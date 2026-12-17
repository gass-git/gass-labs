import S from "./styles/Nav.module.css";
import { useNavigate, useLocation } from "react-router";
import { navRoutes } from "../router";
import type { NavRoute, ShowAboveWidth } from "../types";
import useVW from "use-viewport-width";

export default function Nav({ showAboveWidth }: ShowAboveWidth) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAboveWidth = useVW(100) > showAboveWidth;

  function handleClassName(navRoute: NavRoute) {
    return navRoute.path == location.pathname ? S.selected : S.hoverEffect;
  }

  return (
    isAboveWidth && (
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
    )
  );
}
