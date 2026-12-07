import S from "./styles/NewsMedia.module.css";
import type { News } from "../types";

export default function NewsMedia({
  data,
  mediaSide,
}: {
  data: News;
  mediaSide: string;
}) {
  const { title, imgSrc, date, content } = data;

  function newsBody() {
    if (mediaSide == "left") {
      return (
        <>
          <div className={S.imageWrapper}>
            <img src={imgSrc} />
          </div>
          <div className={S.textWrapper}>
            {date} - {content}
          </div>
        </>
      );
    } else {
      return (
        <>
          <div className={S.textWrapper}>
            {date} - {content}
          </div>
          <div className={S.imageWrapper}>
            <img src={imgSrc} />
          </div>
        </>
      );
    }
  }

  return (
    <div className={S.itemContainer}>
      <div className={S.col}>
        <div className={S.title}>{title}</div>
      </div>

      <div className={S.col}>{newsBody()}</div>
    </div>
  );
}
