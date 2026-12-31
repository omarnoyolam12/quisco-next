"use client";

import { FC } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Category } from "@/src/data/postgres/client";

interface Props {
  category: Category;
}

export const CategoryItem: FC<Props> = ({ category }) => {
  const params = useParams();
  const selectedCategory = (params.category as string) || "all";
  const isSelected = selectedCategory === category.slug;

  return (
    <Link
      href={`/catalog/${category.slug}`}
      key={category.id}
      aria-pressed={isSelected}
      className={
        isSelected
          ? "inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change whitespace-nowrap"
          : "inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
      }>
      <span className="font-label text-label-md">{category.name}</span>
    </Link>
  );
};
