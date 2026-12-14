import S from "./styles/Nav.module.css";
import { useNavigate, useLocation } from "react-router";

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const routes = [
    { pathnameList: ["/news", "/"], name: "news" },
    { pathnameList: ["/products"], name: "products" },
    { pathnameList: ["/about"], name: "about" },
  ];

  const selected = (pathnameList: Array<string>) =>
    pathnameList.includes(location.pathname);

  return (
    <div className={S.container}>
      {routes.map((el) => (
        <div
          onClick={() => navigate(el.pathnameList[0])}
          className={selected(el.pathnameList) ? S.selected : S.hoverEffect}
          key={el.pathnameList[0]}
        >
          {el.name}
        </div>
      ))}
    </div>
  );
}
