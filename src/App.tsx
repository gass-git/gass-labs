import { BrowserRouter } from "react-router";
import S from "./App.module.css";
import floatingIsland from "./assets/floating-island.png";
import { Brand, Footer, Nav, NavDrawer, SectionBox } from "./components";
import { MountRouteSection } from "./router";

export default function App() {
  return (
    <BrowserRouter basename="">
      <div className={S.top}>
        <Brand />
        <Nav />
      </div>

      <div className={S.drawer}>
        <NavDrawer />
      </div>

      <div className={S.page}>
        <div className={S.banner}>
          <div className={S.left}>
            <img src={floatingIsland} />
          </div>
          <div className={S.right}>
            <SectionBox />
          </div>
        </div>

        <div className={S.section}>
          <MountRouteSection />
        </div>

        <div className={S.footer}>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
