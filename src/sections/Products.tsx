import S from "./styles/Products.module.css";
import ProductCard from "../content-blocks/ProductCard";
import { getProducts } from "../content";

export default function Products() {
  const products = getProducts();

  return (
    <div className={S.wrapper}>
      {products.map((product) => {
        return (
          <ProductCard
            title={product.title}
            fragment={product.content}
            image={product.imgSrc}
            imageSide="right"
          />
        );
      })}
    </div>
  );
}
