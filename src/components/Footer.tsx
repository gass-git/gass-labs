import S from "./styles/Footer.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faTiktok,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <div className={S.container}>
      <div className={S.leftWrapper}>
        <div className={S.brand}>© GassLabs 2026</div>
        <div className={S.subBrand}>Software Crafted by Humans</div>
      </div>
      <div className={S.iconsWrapper}>
        <FontAwesomeIcon icon={faYoutube} className={S.icon} />
        <FontAwesomeIcon icon={faTiktok} className={S.icon} />
        <FontAwesomeIcon icon={faLinkedinIn} className={S.icon} />
      </div>
    </div>
  );
}
