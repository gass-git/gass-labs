import S from "./styles/LatestNews.module.css";
import type { News } from "../types";
import { useState } from "react";

export default function LatestNews({ data }: { data: News }) {
  const { title, imgSrc, date, content } = data;
  const [showAll, setShowAll] = useState(false);

  function getContent(all: boolean = false, paragraph: number = 0) {
    if (all) {
      return content.map((paragraph) => <p>{paragraph}</p>);
    } else {
      return <p>{content[paragraph]}</p>;
    }
  }

  return (
    <div className={S.itemContainer} onClick={() => setShowAll(!showAll)}>
      <div>
        <div className={S.title}>{title}</div>
        <div className={S.subtitle}>{date}</div>
      </div>

      <div className={S.newsBody}>
        <div className={S.col}>
          <div className={S.imageWrapper}>
            <img src={imgSrc} />
          </div>
          <div className={S.textWrapper}>{getContent(showAll)}</div>
        </div>
        <div className={S.readMoreLabel}>Read more</div>
      </div>
    </div>
  );
}
