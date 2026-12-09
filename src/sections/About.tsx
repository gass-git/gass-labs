import { IntroBox } from "../components";
import S from "./styles/About.module.css";

export default function About() {
  return( 
    <div className={S.wrapper}>
      <div><IntroBox /></div>
    </div>
  );
}
