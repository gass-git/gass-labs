import ProductCard from "./children/ProductCard";
import getProducts from "./data";

export default function Products() {
  const products = getProducts();

  return (
    <>
      <h1>FREE & OPEN SOURCE</h1>
      <div>
        {products.map((p, i) => {
          return (
            <ProductCard
              title={p.title}
              fragment={p.fragment}
              imgSrc={p.imgSrc}
              underDevelopment={p.underDevelopment}
              repoLink={p.repoLink}
              demoLink={p.demoLink}
              key={i}
            />
          );
        })}
      </div>
    </>
  );
}
