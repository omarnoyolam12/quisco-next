import { Suspense } from "react";
import { CategoryItem } from "./CategoryItem";
import { getCategories } from "../../application/get-categories.action";

export const Categories = async () => {
  const categories = await getCategories();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      {/* Horizontal Category Chips */}
      <nav
        aria-label="Categorías de productos"
        className="overflow-x-auto no-scrollbar">
        <Suspense
          fallback={
            <div className="flex items-center gap-2 w-max pb-1 sm:pb-0">
              {categories.map((category) => (
                <span
                  key={category.id}
                  className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant whitespace-nowrap">
                  <span className="font-label text-label-md">
                    {category.name}
                  </span>
                </span>
              ))}
            </div>
          }>
          <div className="flex items-center gap-2 w-max pb-1 sm:pb-0">
            {categories.map((category) => {
              return <CategoryItem key={category.id} category={category} />;
            })}
          </div>
        </Suspense>
      </nav>
    </div>
  );
};
