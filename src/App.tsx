import { BrowserRouter } from "react-router";
import S from "./App.module.css";
import { Banner, Brand, Footer, Nav, MobileDrawer } from "./components";
import { MountRouteSection } from "./components";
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

      <MobileDrawer
        breakpoint={breakpoint}
        show={showMobileDrawer}
        setShow={setShowMobileDrawer}
      />

      <div className={S.page}>
        <Banner />
        <MountRouteSection />

        <div className={S.footer}>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
