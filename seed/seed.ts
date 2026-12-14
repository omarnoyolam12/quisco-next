import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/src/data/postgres/client";
import { categories } from "./data/categories";
import { products } from "./data/products";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Limpiar registros previos en orden (primero productos por la FK)
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Insertar categorías y obtener sus UUIDs generados
  const createdCategories = await prisma.category.createManyAndReturn({
    data: categories,
  });

  // Mapear slug -> uuid generado en BD
  const categoryIdBySlug = new Map(
    createdCategories.map((category) => [category.slug, category.id]),
  );

  // Mapear categoryId numérico (1..6) de products.ts al UUID real
  const productsData = products.map((product) => {
    const category = categories[product.categoryId - 1];
    const categoryUuid = category
      ? categoryIdBySlug.get(category.slug)
      : undefined;

    if (!categoryUuid) {
      throw new Error(
        `Categoría no encontrada para "${product.name}" (categoryId: ${product.categoryId})`,
      );
    }

    return {
      name: product.name,
      price: product.price,
      image: product.image,
      categoryId: categoryUuid,
    };
  });

  await prisma.product.createMany({
    data: productsData,
  });

  console.log(
    `Seed completado: ${createdCategories.length} categorías y ${productsData.length} productos insertados.`,
  );
}

main()
  .catch((error) => {
    console.error("Error al ejecutar el seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
