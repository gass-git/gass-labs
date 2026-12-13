import { BrowserRouter, Route, Routes } from "react-router";
import * as C from "./components";
import S from "./App.module.css";
import topBanner from "./assets/top-banner.png";
import { News, Products, About } from "./sections";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faYoutube, faTiktok } from "@fortawesome/free-brands-svg-icons";

export default function App() {
  return (
    <BrowserRouter basename="">
      <div className={S.topBar}>
        <div>
          <C.Brand />
        </div>
        <div>
          <C.Nav />
        </div>
      </div>

      <div className={S.NavDrawer}>
        <C.NavDrawer />
      </div>
      <div className={S.pageBody}>
        <div className={S.banner}>
          <div>
            <img src={topBanner} />
          </div>
          <div>
            <C.SectionBox />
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

        <div className={S.pageBodyClose}>
          <FontAwesomeIcon
            icon={faYoutube}
            style={{
              fontSize: "3rem",
              marginTop: "2px",
              color: "rgba(255,255,255,0.3)",
            }}
            className="fa-icon"
          />
          <FontAwesomeIcon
            icon={faTiktok}
            style={{
              fontSize: "2.8rem",
              marginTop: "2px",
              color: "rgba(255,255,255,0.3)",
            }}
            className="fa-icon"
          />
        </div>
      </div>

      <div className={S.footerSlot}>
        <C.Footer />
      </div>
    </BrowserRouter>
  );
}
