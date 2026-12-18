import { useNavigate } from "react-router";
import lab_flask from "../assets/flask_animation_v2.apng";
import S from "./styles/Brand.module.css";

export default function Brand() {
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate("/")} className={S.brand}>
      <img className={S.logo} src={lab_flask} />
      <div className={S.name}>GassLabs</div>
    </div>
  );
}
