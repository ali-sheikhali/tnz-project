import { products } from "../data/products";
import type { ProductType } from "../types/productTypes";

/**
 * Get all products that belong to one category.
 *
 * Each product in `features/products/data/products.ts` has a `categoryId`
 * that matches an `id` in `features/categories/data/categories.ts`.
 * The category page calls this after finding the selected category,
 * so it only shows products for that category.
 */
export function getProductsByCategoryId(categoryId: number): ProductType[] {
  return products.filter((product) => product.categoryId === categoryId);
}


export function getProductDetailById(
  productId: number
): ProductType | undefined {
  return products.find((product) => product.id === productId);
}