import { prisma } from "@/src/data/prisma";

export const getCategories = async () => {
  "use cache";
  return await prisma.category.findMany();
};
