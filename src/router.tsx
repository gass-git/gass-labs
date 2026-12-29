import { News, Products, About } from "./sections/index";
import type { NavRoute } from "./types";

export const navRoutes: Array<NavRoute> = [
  { path: "/", el: <News />, name: "news" },
  { path: "/products", el: <Products />, name: "products" },
  { path: "/about", el: <About />, name: "about" },
];
