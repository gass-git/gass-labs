import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import S from "./styles/Hamburger.module.css";

export default function Hamburger({ showMobileDrawer, setShowMobileDrawer }) {
  return (
    <div className={S.hamburger}>
      <FontAwesomeIcon
        icon={faBars}
        onClick={() => setShowMobileDrawer(!showMobileDrawer)}
      />
    </div>
  );
}
