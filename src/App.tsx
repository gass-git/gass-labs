import { BrowserRouter } from "react-router";
import S from "./App.module.css";
import { Banner, Brand, Footer, Nav, MobileDrawer } from "./components";
import { MountRouteSection } from "./router";
import { config } from "./config";
import { useState } from "react";

export default function App() {
  const breakpoint = 600;
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);

  return (
    <BrowserRouter basename={config.basename}>
      <div className={S.top}>
        <Brand />
        <Nav
          breakpoint={breakpoint}
          showMobileDrawer={showMobileDrawer}
          setShowMobileDrawer={setShowMobileDrawer}
        />
      </div>

      <MobileDrawer show={showMobileDrawer} breakpoint={breakpoint} />

      <div className={S.page}>
        <Banner />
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
