import S from "./styles/ProductCard.module.css";
import type { Product } from "../../../types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCodeBranch } from "@fortawesome/free-solid-svg-icons";

export default function ProductCard({ ...p }: Product) {
  return (
    <div className={S.card}>
      <div className={S.cover}>
        <img src={p.imgSrc} />
      </div>

      <div className={S.rightBox}>
        <div className={S.top}>
          <h2>{p.title}</h2>
          <p>{p.fragment}</p>
        </div>

        <div className={S.bottom}>
          {p.repoLink && (
            <div className={S.link}>
              <a href={p.repoLink} target="_blank">
                <FontAwesomeIcon icon={faCodeBranch} className={S.icon} />
              </a>
            </div>
          )}

          {p.demoLink && (
            <div className={S.link}>
              <a href={p.demoLink} target="_blank">
                live demo
              </a>
            </div>
          )}

          {p.underDevelopment && <div className={S.tag}>under development</div>}
        </div>
      </div>
    </div>
  );
}
