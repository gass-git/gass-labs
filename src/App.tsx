import { BrowserRouter, Route, Routes } from "react-router";
import S from "./App.module.css";
import floatingIsland from "./assets/floating-island.png";
import { Brand, Footer, Nav, NavDrawer, SectionBox } from "./layout/components";
import { News, Products, About } from "./sections";

export default function App() {
  return (
    <BrowserRouter basename="">
      <div className={S.topBar}>
        <div>
          <Brand />
        </div>
        <div>
          <Nav />
        </div>
      </div>

      <div className={S.NavDrawer}>
        <NavDrawer />
      </div>

      <div className={S.pageBody}>
        <div className={S.banner}>
          <div className={S.leftSide}>
            <img src={floatingIsland} />
          </div>
          <div className={S.rightSide}>
            <SectionBox />
          </div>
        </div>

        <div className={S.contentSlot}>
          <Routes>
            <Route path="/" element={<News />} key={0} />
            <Route path="/news" element={<News />} key={1} />
            <Route path="/products" element={<Products />} key={2} />
            <Route path="/about" element={<About />} key={3} />
          </Routes>
        </div>

        <div className={S.footerSlot}>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
