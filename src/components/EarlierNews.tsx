import S from "./styles/EarlierNews.module.css";
import type { News } from "../types";
import bookStack from "../assets/book-stack.png";

export default function earlierNews({ data }: { data: News[] }) {
  return (
    <>
      <div className={S.headerFlexbox}>
        <div>earlier news</div>
        <img src={bookStack} />
      </div>
      <div className={S.gridWrapper}>
        {data.map((news, i) => (
          <div key={i}>
            <div className={S.title}>{news.title}</div>
            <div className={S.subtitle}>{news.date}</div>
            <div className={S.content}>
              <p>{news.content[0]}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
