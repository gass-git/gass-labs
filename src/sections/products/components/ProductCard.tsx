import S from "./styles/ProductCard.module.css";
import type { ProductCard } from "../../../types";

export default function ProductCard({
  title,
  fragment,
  imgSrc,
  imageSide,
  underDevelopment,
  repoLink,
  demoLink,
}: ProductCard) {
  return (
    <div className={S.card}>
      <div className={S.cover}>
        <img src={imgSrc} />
      </div>

      <div className={S.rightBox}>
        <div className={S.top}>
          <h2>{title}</h2>
          <p>{fragment}</p>
        </div>

        <div className={S.bottom}>
          {repoLink && (
            <div className={S.link}>
              <a href={repoLink} target="_blank">
                repo
              </a>
            </div>
          )}

          {demoLink && (
            <div className={S.link}>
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
    </div>
  );
}
