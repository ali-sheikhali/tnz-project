import Loading from "@/app/loading";
import ProductDetailData from "@/features/products/components/ProductDetailData";
import { Suspense } from "react";

type Props = {
  params: Promise<{ id: number }>;
};

export default async function ProductDetail({ params }: Props) {
  

  return (
    <div>
     <Suspense fallback={<Loading />}>
      <ProductDetailData params={params} />
    </Suspense>
    </div>
  );
}
