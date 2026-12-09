import { useEffect } from "react";
import S from "./styles/Nav.module.css";
import { useNavigate, useLocation } from "react-router";

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const routes = [
    { path: ["/", "/news"], name: "news", about: "On the burner." },
    {
      path: ["/products"],
      name: "products",
      about: "It's all about the experience.",
    },
    { path: ["/about"], name: "about", about: "Baked by human hands. AI is our little companion who whispers." },
  ];

  useEffect(() => {
    updateNavData(0);
  }, []);

  function updateNavData(i: number) {
    const { path, name, about } = routes[i];
    navigate(path[0], { state: { name: name, about: about } });
  }

  return (
    <div className={S.container}>
      {routes.map((el, i) => (
        <div
          onClick={() => updateNavData(i)}
          className={
            routes[i].path.includes(location.pathname) ? S.selected : ""
          }
          key={el.path[0]}
        >
          {routes[i].name}
        </div>
      ))}
    </div>
  );
}
