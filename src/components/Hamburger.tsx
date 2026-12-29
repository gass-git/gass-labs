import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import S from "./styles/Hamburger.module.css";
import type { HamburgerParams } from "../types";

export default function Hamburger({
  showMobileDrawer,
  setShowMobileDrawer,
}: HamburgerParams) {
  return (
    <div className={S.hamburger}>
      <FontAwesomeIcon
        icon={faBars}
        onClick={() => setShowMobileDrawer(!showMobileDrawer)}
      />
    </div>
  );
}
