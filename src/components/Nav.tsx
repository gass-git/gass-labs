import S from "./styles/Nav.module.css";
import { useNavigate, useLocation } from "react-router";
import { navRoutes } from "../router";
import type { NavRoute } from "../types";
import useVW from "use-viewport-width";
import Hamburger from "./Hamburger";
import type { NavParams } from "../types";

export default function Nav({
  breakpoint,
  showMobileDrawer,
  setShowMobileDrawer,
}: NavParams) {
  const navigate = useNavigate();
  const location = useLocation();
  const underBreakpoint = useVW(100) < breakpoint;

  function handleClassName(navRoute: NavRoute) {
    return navRoute.path == location.pathname ? S.selected : S.hoverEffect;
  }

  return underBreakpoint ? (
    <Hamburger
      showMobileDrawer={showMobileDrawer}
      setShowMobileDrawer={setShowMobileDrawer}
    />
  ) : (
    <div className={S.nav}>
      {navRoutes.map((navRoute) => (
        <div
          onClick={() => navigate(navRoute.path)}
          className={handleClassName(navRoute)}
          key={navRoute.path}
        >
          {navRoute.name}
        </div>
      ))}
    </div>
  );
}
