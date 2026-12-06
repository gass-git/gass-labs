import { BrowserRouter } from "react-router";
import * as C from "./components";
import "./App.css";
import topBanner from "./assets/top-banner.png";

function App() {
  return (
    <BrowserRouter basename="">
      <div className="top-bar">
        <div>
          <C.Brand />
        </div>
        <div>
          <C.Nav />
        </div>
      </div>

      {/* TODO: expand when clicking on top right menu icon (small screens) */}
      <div className="nav-drawer">
        <C.NavDrawer />
      </div>

      <div className="page-body">
        
        {/* flex container wrapper */}
        <div className="banner">
            {/* two flex child containers */}
            <div><img src={topBanner} /></div>
            <div><C.SectionBox data={{title: "Title", about: "here goes some info about the section"}}/></div>
        </div>


        <div className="content-slot">
          <C.Content />
        </div>

        <div className="page-body-close">
        </div>
      </div>

      <div className="footer-slot">
        <C.Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
