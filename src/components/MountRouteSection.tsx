import { Routes, Route } from "react-router";
import { navRoutes } from "../router";
import S from "./styles/MountRouteSection.module.css";

export default function MountRouteSection() {
  return (
    <div className={S.section}>
      <Routes>
        {navRoutes.map((route, i) => (
          <Route path={route.path} element={route.el} key={i} />
        ))}
      </Routes>
    </div>
  );
}
