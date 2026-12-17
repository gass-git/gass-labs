import { useNavigate, useLocation } from "react-router";
import useVW from "use-viewport-width";
import { navRoutes } from "../router";
import type { NavRoute, ShowBelowWidth } from "../types";
import S from "./styles/MobileNav.module.css";

export default function MobileNav({ showBelowWidth }: ShowBelowWidth) {
  const navigate = useNavigate();
  const location = useLocation();
  const isBelowWidth = useVW(100) < showBelowWidth;

  function handleClassName(navRoute: NavRoute) {
    return navRoute.path == location.pathname ? S.selected : S.hoverEffect;
  }

  return (
    isBelowWidth && (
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
