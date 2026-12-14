import S from "./styles/EarlierNews.module.css";
import type { News } from "../../../types";

export default function earlierNews({ data }: { data: News[] }) {
  return (
    <>
      <h1>earlier</h1>
      <div className={S.card}>
        <div className={S.grid}>
          {data.map((news, i) => (
            <div key={i}>
              <h2>{news.title}</h2>
              <div className={S.subtitle}>{news.date}</div>
              <p>{news.content[0]}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
