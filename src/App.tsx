import { BrowserRouter, useLocation, useParams } from "react-router";
import * as C from "./components";
import "./App.css";
import topBanner from "./assets/top-banner.png";

function AppContent() {
  const location = useLocation();
  const { sectionTitle } = location.state || {};
  const { key } = useParams();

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
          <div><img src={topBanner} /></div>
          <div><C.SectionBox data={{ title: location.pathname.slice(1), about: sectionTitle }} /></div>
      </div>


      <div className="content-slot">
        <C.Content />
      </div>

      <div className="page-body-close">
      </div>
    </div><div className="footer-slot">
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
