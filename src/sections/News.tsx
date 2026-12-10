import { getNews } from "../content";
import LatestNews from "../components/LatestNews";
import { EarlierNews } from "../components";

export default function News() {
  const newsData = getNews();

  return (
    <div>
      <LatestNews data={newsData[0]} />
      <EarlierNews data={newsData.slice(1)} />
    </div>
  );
}
