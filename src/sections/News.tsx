import S from "./styles/News.module.css";

import { getNews } from "../content";
import LatestNews from "../content-blocks/LatestNews";

export default function News() {
  const latestNewsData = getNews()[0];

  return (
    <div className={S.mainWrapper}>
      <LatestNews data={latestNewsData} />

      <div className={S.earlierNews}>
        <div>asd</div>
        <div>asd</div>
        <div>asd</div>
        <div>asd</div>
      </div>
    </div>
  );
}
