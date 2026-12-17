import S from "./styles/Nav.module.css";
import { useNavigate, useLocation } from "react-router";
import { navRoutes } from "../router";
import type { NavRoute } from "../types";

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleClassName(navRoute: NavRoute) {
    return navRoute.path == location.pathname ? S.selected : S.hoverEffect;
  }

  return (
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
