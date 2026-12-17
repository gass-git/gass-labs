import floatingIsland from "../assets/floating-island.png";
import SectionBox from "./SectionBox";
import S from "./styles/Banner.module.css";
import useVW from "use-viewport-width";

export default function () {
  const w = useVW(100);

  return (
    <div className={S.banner}>
      <div className={S.left}>
        <img src={floatingIsland} />
      </div>
      {w > 850 && (
        <div className={S.right}>
          <SectionBox />
        </div>
      )}
    </div>
  );
}
