import S from "./styles/EarlierNews.module.css";
import type { News } from "../types";

export default function earlierNews({ data }: { data: News[] }) {
  return (
    <>
      <div className={S.gridWrapper}>
        {data.map((news) => {
          return (
            <>
              <div>
                <div className={S.title}>{news.title}</div>
                <div className={S.subtitle}>{news.date}</div>
                <div className={S.content}>
                  <p>{news.content[0]}</p>
                </div>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
}
