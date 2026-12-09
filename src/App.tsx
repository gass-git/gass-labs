import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import * as C from "./components";
import "./App.css";
import topBanner from "./assets/top-banner.png";
import { News, Products, About } from "./sections";

function AppContent() {
  const location = useLocation();
  const { name: routeName, about: routeAbout } = location.state || {};

  return <>
      <div className="top-bar">
        <div>
          <C.Brand />
        </div>
        <div>
          <C.Nav />
        </div>
      </div>

      <div className="nav-drawer">
        <C.NavDrawer />
      </div>
      <div className="page-body">
        <div className="banner">
          <div>
            <img src={topBanner} />
          </div>
          <div>
            <C.SectionBox data={{ title: routeName, about: routeAbout }} />
          </div>
      </div>


      <div className="content-slot">
        <Routes>
          <Route path="/" element={<News />} key={0} />
          <Route path="/news" element={<News />} key={1} />
          <Route path="/products" element={<Products />} key={2} />
          <Route path="/about" element={<About />} key={3} />
        </Routes>
      </div>

      <div className="page-body-close" />
    </div>
    
    <div className="footer-slot">
      <C.Footer />
    </div>
    </>
}

function App() {
  return (
    <BrowserRouter basename="">
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
