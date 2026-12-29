import { useNavigate, useLocation } from "react-router";
import { navRoutes } from "../router";
import type { NavRoute } from "../types";
import S from "./styles/MobileNav.module.css";
import useVW from "use-viewport-width";

export default function MobileNav({ show, breakpoint }) {
  const navigate = useNavigate();
  const location = useLocation();
  const underBreakpoint = useVW(100) < breakpoint;

  function handleClassName(navRoute: NavRoute) {
    return navRoute.path == location.pathname ? S.selected : S.hoverEffect;
  }

  return (
    show &&
    underBreakpoint && (
      <div className={S.mobileNav}>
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
    )
  );
}
