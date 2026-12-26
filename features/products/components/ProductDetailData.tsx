import { getProductDetailById } from "../services/productServices";
import ProductDetailContent from "./ProductDetailContent";

type Props = {
  params: Promise<{ id: number }>;
};

export default async function ProductDetailData({ params }: Props) {
  const { id } = await params;

  const productDetail = getProductDetailById(Number(id));
  return (
    <div>
      <ProductDetailContent productDetail={productDetail} />
    </div>
  );
}
