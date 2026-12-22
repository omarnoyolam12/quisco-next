import { prisma } from "@/src/data/prisma";

export const getProducts = async (category: string) => {
  "use cache";
  const products = await prisma.product.findMany({
    where: {
      category: { slug: category },
    },
  });

  return products;
};
