import S from "./styles/LatestNews.module.css";
import type { News } from "../../../types";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import type { NewsText } from "../../../types";

export default function LatestNews({ data }: { data: News }) {
  const { ...d } = data;
  const [showAll, setShowAll] = useState(false);

  function NewsText({ all, paragraph = 0 }: NewsText) {
    return all ? (
      d.content.map((paragraph, i) => <p key={i}>{paragraph}</p>)
    ) : (
      <p>{d.content[paragraph]}</p>
    );
  }

  return (
    <>
      <h1>LATEST</h1>

      <div className={S.card} onClick={() => setShowAll(!showAll)}>
        <div className={S.leftBox}>
          {d.faIcon && (
            <FontAwesomeIcon icon={d.faIcon} className={S.coverIcon} />
          )}
        </div>

        <div className={S.rightBox}>
          <div className={S.header}>
            <div className={S.leftItem}>
              <h2>{d.title}</h2>
              <h3>{d.date}</h3>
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
