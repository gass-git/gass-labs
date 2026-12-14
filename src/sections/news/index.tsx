import getNews from "./data";
import EarlierNews from "./components/EarlierNews";
import LatestNews from "./components/LatestNews";

export default function News() {
  const newsData = getNews();

  return (
    <div>
      <LatestNews data={newsData[0]} />
      <EarlierNews data={newsData.slice(1)} />
    </div>
  );
}
