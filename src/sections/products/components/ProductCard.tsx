import S from "./styles/ProductCard.module.css";
import type { ProductCard } from "../types";

export default function ProductCard({
  title,
  fragment,
  imgSrc,
  imageSide,
  underDevelopment,
  repoLink,
  demoLink,
}: ProductCard) {
  function GetSummaryJSX() {
    return (
      <div className={S.summary}>
        <h1>{title}</h1>

        <p>{fragment}</p>

        <div className={S.linksContainer}>
          {repoLink && (
            <div className={S.linkWrapper}>
              <a href={repoLink} target="_blank">
                repo
              </a>
            </div>
          )}

          {demoLink && (
            <div className={S.linkWrapper}>
              <a href={demoLink} target="_blank">
                live demo
              </a>
            </div>
          )}

          {underDevelopment && (
            <span className={S.tag}>🧪 under development</span>
          )}
        </div>
      </div>
    );
  }

  if (imageSide == "left") {
    return (
      <div className={S.card}>
        <div className={S.imageWrapper}>
          <img className={S.image} src={imgSrc} />
        </div>

        <GetSummaryJSX />
      </div>
    );
  } else {
    return (
      <div className={S.card}>
        <GetSummaryJSX />

        <div className={S.imageWrapper}>
          <img className={S.image} src={imgSrc} />
        </div>
      </div>
    );
  }
}
