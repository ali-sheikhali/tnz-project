import { categories } from "../data/categories";
import type { Category } from "../types/categoriesType";

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryById(id: number): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
