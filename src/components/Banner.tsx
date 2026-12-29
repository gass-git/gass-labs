import floatingIsland from "../assets/floating-island.png";
import SectionBox from "./SectionBox";
import S from "./styles/Banner.module.css";

export default function Banner() {
  return (
    <div className={S.banner}>
      <div className={S.left}>
        <img src={floatingIsland} />
      </div>
      <div className={S.right}>
        <SectionBox />
      </div>
    </div>
  );
}
