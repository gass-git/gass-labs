import { useNavigate, useLocation } from "react-router";
import { navRoutes } from "../router";
import type { MobileDrawerParams, NavRoute } from "../types";
import S from "./styles/MobileDrawer.module.css";
import useVW from "use-viewport-width";

export default function MobileDrawer({
  breakpoint,
  show,
  setShow,
}: MobileDrawerParams) {
  const navigate = useNavigate();
  const location = useLocation();
  const underBreakpoint = useVW(100) < breakpoint;

  function handleClassName(navRoute: NavRoute) {
    return navRoute.path == location.pathname ? S.selected : S.hoverEffect;
  }

  function handleClick(navRoute: NavRoute) {
    navigate(navRoute.path);
    setShow(false);
  }

  return (
    show &&
    underBreakpoint && (
      <div className={S.mobileDrawer}>
        {navRoutes.map((navRoute) => (
          <div
            onClick={() => handleClick(navRoute)}
            className={handleClassName(navRoute)}
            key={navRoute.path}
          >
            {navRoute.name}
          </div>
        ))}
      </div>
    )
  );
}
