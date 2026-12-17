import { BrowserRouter } from "react-router";
import S from "./App.module.css";
import { Banner, Brand, Footer, Nav, MobileNav } from "./components";
import { MountRouteSection } from "./router";

export default function App() {
  return (
    <BrowserRouter basename="">
      <div className={S.top}>
        <Brand />
        <Nav />
      </div>

      <MobileNav />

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
