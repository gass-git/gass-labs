import S from "./styles/LatestNews.module.css";
import type { News } from "../../../types";
import { useState } from "react";

export default function LatestNews({ data }: { data: News }) {
  const { title, imgSrc, date, content } = data;
  const [showAll, setShowAll] = useState(false);

  function NewsText({
    all,
    paragraph = 0,
  }: {
    all: boolean;
    paragraph?: number;
  }) {
    if (all) {
      return content.map((paragraph, i) => {
        return (
          <p key={i}>
            {i == 0 && (
              <>
                <span className={S.date}>{date}</span>
                <span> – </span>
              </>
            )}
            {paragraph}
          </p>
        );
      });
    } else {
      return (
        <p>
          <span className={S.date}>{date}</span>
          <span> – </span>
          {content[paragraph]}
        </p>
      );
    }
  }

  return (
    <>
      <h1>What's new</h1>

      <div className={S.card} onClick={() => setShowAll(!showAll)}>
        <h2>{title}</h2>

        <div className={S.body}>
          <div className={S.contentBox}>
            <div className={S.imageWrapper}>
              <img src={imgSrc} />
            </div>
            <div className={S.textWrapper}>
              <NewsText all={showAll} />
            </div>
          </div>

          <div>{/* TODO: show down arrow (on hover) */}</div>
        </div>
      </div>
    </>
  );
}
