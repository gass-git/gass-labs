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

  return (
    <div className={S.container}>
      {routes.map((el) => (
        <div
          onClick={() => navigate(el.pathname[0])}
          className={
            el.pathname.includes(location.pathname) ? S.selected : ""
          }
          key={el.pathname[0]}
        >
          {el.name}
        </div>
      ))}
    </div>
  );
}
