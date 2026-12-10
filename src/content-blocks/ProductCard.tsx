import S from "./styles/ProductCard.module.css";

type ProductCardProps = {
  title: string;
  fragment: any;
  image: string;
  imageSide: string;
};

export default function ProductCard({
  title,
  fragment,
  image,
  imageSide,
}: ProductCardProps) {
  if (imageSide == "left") {
    return (
      <div className={S.card}>
        <div className={S.imageWrapper}>
          <img className={S.image} src={image} />
        </div>

        <div className={S.summary}>
          <h1>{title}</h1>
          <p>{fragment}</p>
        </div>
      </div>
    );
  } else {
    return (
      <div className={S.card}>
        <div className={S.summary}>
          <h1>{title}</h1>
          <p>{fragment}</p>
        </div>

        <div className={S.imageWrapper}>
          <img className={S.image} src={image} />
        </div>
      </div>
    );
  }
}
