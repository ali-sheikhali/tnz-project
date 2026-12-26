import NotFound from "@/app/not-found";
import { ProductType } from "../types/productTypes";

type Props = {
  productDetail: ProductType | undefined;
};

export default function ProductDetailContent({ productDetail }: Props) {
  if (!productDetail) {
    return NotFound();
  }

  return <div>{productDetail.title}</div>;
}
