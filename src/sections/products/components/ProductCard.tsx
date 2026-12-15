import S from "./styles/ProductCard.module.css";
import type { ProductCard } from "../../../types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCodeBranch } from "@fortawesome/free-solid-svg-icons";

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
                <FontAwesomeIcon icon={faCodeBranch} className={S.icon} />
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

          {underDevelopment && <div className={S.tag}>under development</div>}
        </div>
      </div>
    </div>
  );
}
