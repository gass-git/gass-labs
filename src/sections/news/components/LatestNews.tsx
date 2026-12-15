import S from "./styles/LatestNews.module.css";
import type { News } from "../../../types";
import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpaceAwesome } from "@fortawesome/free-brands-svg-icons";
import {
  faGlasses,
  faMinus,
  faPlus,
  faSquareMinus,
  faSquarePlus,
} from "@fortawesome/free-solid-svg-icons";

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
        return <p key={i}>{paragraph}</p>;
      });
    } else {
      return <p>{content[paragraph]}</p>;
    }
  }

  return (
    <>
      <h1>LATEST</h1>

      <div className={S.card} onClick={() => setShowAll(!showAll)}>
        <div className={S.leftBox}>
          <FontAwesomeIcon icon={faSpaceAwesome} className={S.coverIcon} />
        </div>

        <div className={S.rightBox}>
          <div className={S.header}>
            <div className={S.leftItem}>
              <h2>{title}</h2>
              <h3>{date}</h3>
            </div>

            <div className={S.rightItem}>
              <FontAwesomeIcon
                icon={showAll ? faMinus : faPlus}
                className={S.icon}
              />
            </div>
          </div>

          <div className={S.textBox}>
            <NewsText all={showAll} />
          </div>
        </div>
      </div>
    </>
  );
}
