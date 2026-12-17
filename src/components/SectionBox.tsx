import { useLocation } from "react-router";
import S from "./styles/SectionBox.module.css";
import type { SectionBoxData } from "../types";

export default function SectionBox() {
  const location = useLocation();
  const data: SectionBoxData = {
    "/": { title: "On the burner", about: "Stay up to date with the latest " },
    "/news": {
      title: "On the burner",
      about: "Stay up to date with the latest ",
    },
    "/products": {
      title: "our software",
      about: "It's all about the experience",
    },
    "/about": {
      title: "by human hands",
      about: "AI is our little companion who whispers",
    },
  };

  return (
    <div className={S.centerContent}>
      <div className={S.wrapper}>
        <div className={S.title}>{data[location.pathname].title}</div>
        <div className={S.about}>{data[location.pathname].about ?? ""}</div>
      </div>
    </div>
  );
}
