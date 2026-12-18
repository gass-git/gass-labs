import { BrowserRouter } from "react-router";
import S from "./App.module.css";
import { Banner, Brand, Footer, Nav, MobileNav } from "./components";
import { MountRouteSection } from "./router";
import { config } from "./config";

export default function App() {
  return (
    <BrowserRouter basename={config.routerBasename}>
      <div className={S.top}>
        <Brand />
        <Nav showAboveWidth={600} />
      </div>

      <MobileNav showBelowWidth={600} />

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
