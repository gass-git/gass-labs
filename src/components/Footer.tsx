import S from "./styles/Footer.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faTiktok,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { config } from "../config";

export default function Footer() {
  return (
    <div className={S.footer}>
      <div className={S.left}>
        <div className={S.brand}>© GassLabs 2026</div>
        <div className={S.underbrand}>Software Crafted by Humans</div>
      </div>
      <div className={S.right}>
        <FontAwesomeIcon
          icon={faYoutube}
          onClick={() => window.open(config.youtube, "_blank")}
        />
        <FontAwesomeIcon
          icon={faLinkedinIn}
          onClick={() => window.open(config.linkedin, "_blank")}
        />
      </div>
    </div>
  );
}
