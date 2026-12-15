import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import S from "./styles/IntroBox.module.css";
import { faFlask } from "@fortawesome/free-solid-svg-icons";

export default function introBox() {
  return (
    <div className={S.card}>
      <div className={S.leftBox}>
        <p>
          The word "Lab" within our brand name is no coincidence, it reflects a
          part of who we are and how we work. This is a place driven by
          experimentation, exploration, and ideas.
        </p>
      </div>
      <div className={S.rightBox}>
        <FontAwesomeIcon icon={faFlask} className={S.coverIcon} />
      </div>
    </div>
  );
}
