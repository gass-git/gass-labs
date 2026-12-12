import S from "./styles/Nav.module.css";
import { useNavigate, useLocation } from "react-router";

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const routes = [
    { pathname: ["/news", "/"], name: "news" },
    { pathname: ["/products"], name: "products" },
    { pathname: ["/about"], name: "about" },
  ];

  const selected = (pathname: string) => pathname.includes(location.pathname);

  return (
    <div className={S.container}>
      {routes.map((el) => (
        <div
          onClick={() => navigate(el.pathname[0])}
          className={selected(el.pathname[0]) ? S.selected : S.hoverEffect}
          key={el.pathname[0]}
        >
          {el.name}
        </div>
      ))}
    </div>
  );
}
