import ProductCard from "../components/ProductCard";
import { getProducts } from "../content";

export default function Products() {
  const products = getProducts();

  return (
    <div>
      {products.map((product) => {
        return (
          <ProductCard
            title={product.title}
            fragment={product.content}
            image={product.imgSrc}
            imageSide="right"
            repoLink={product.repoLink}
            demoLink={product.demoLink}
          />
        );
      })}
    </div>
  );
}
