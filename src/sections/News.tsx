import S from "./styles/News.module.css";
import { getNews } from "../content";
import LatestNews from "../content-blocks/LatestNews";
import { EarlierNews } from "../components";

export default function News() {
  const newsData = getNews();

  return (
    <div className={S.mainWrapper}>
      <LatestNews data={newsData[0]} />
      <EarlierNews data={newsData.slice(1)} />
    </div>
  );
}
