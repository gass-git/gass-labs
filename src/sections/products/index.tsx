import ProductCard from "./components/ProductCard";
import getProducts from "./data";

export default function Products() {
  const products = getProducts();

  return (
    <>
      <h1>FREE & OPEN SOURCE</h1>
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
            <>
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
            </>
          );
        })}
      </div>
    </>
  );
}
