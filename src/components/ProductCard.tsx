import S from "./styles/ProductCard.module.css";

type ProductCardProps = {
  title: string;
  fragment: any;
  image: string;
  imageSide: string;
  repoLink: string;
  demoLink: string;
};

export default function ProductCard({
  title,
  fragment,
  image,
  imageSide,
  repoLink,
  demoLink
}: ProductCardProps) {

  function getSummaryJSX(){
    return (
      <div className={S.summary}>
        <h1>{title}</h1>
        <p>{fragment}</p>
        
        <div className={S.linksContainer}>
          {repoLink && 
            <div className={S.linkWrapper}>
              <a href={repoLink} target="_blank">repo</a>
            </div>
          }
          
          {demoLink &&
            <div className={S.linkWrapper}>
              <a href={demoLink} target="_blank">live demo</a>
            </div>
          }
        </div>
        </div>
    )
  }
  
  if (imageSide == "left") {
    return (
      <div className={S.card}>
        <div className={S.imageWrapper}>
          <img className={S.image} src={image} />
        </div>

        {getSummaryJSX()}
      </div>
    );
  } else {
    return (
      <div className={S.card}>
        {getSummaryJSX()}

        <div className={S.imageWrapper}>
          <img className={S.image} src={image} />
        </div>
      </div>
    );
  }
}
