import S from "./styles/News.module.css";

import { getNews } from "../content";
import LatestNews from "../content-blocks/LatestNews";

export default function News() {
  const newsData = getNews();

  function earlierNews() {
    return (
      <>
        <div className={S.earlierNews}>
          {newsData.slice(1).map((data) => {
            return (
              <>
                <div>
                  <div className={S.title}>{data.title}</div>
                  <div className={S.subtitle}>{data.date}</div>
                  <div className={S.content}>
                    <p>{data.content[0]}</p>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <div className={S.mainWrapper}>
      <LatestNews data={newsData[0]} />
      <div>{earlierNews()}</div>
    </div>
  );
}
