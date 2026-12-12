import ProductCard from "../components/ProductCard";
import { getProducts } from "../content";

export default function Products() {
  const products = getProducts();

  return (
    <div>
      {products.map((product, i) => {
        const {
          title,
          fragment,
          imgSrc,
          underDevelopment,
          repoLink,
          demoLink,
        } = product;

        return (
          <ProductCard
            title={title}
            fragment={fragment}
            imgSrc={imgSrc}
            imageSide="right"
            underDevelopment={underDevelopment}
            repoLink={repoLink}
            demoLink={demoLink}
            key={i}
          />
        );
      })}
    </div>
  );
}
