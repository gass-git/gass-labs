import { useLocation } from "react-router";
import S from "./styles/SectionBox.module.css"

export default function SectionBox(){
    const location = useLocation();
    const data: Record<string, {name: string, about: string}> = {
        "/": {name: "news", about: "On the burner."},
        "/news": {name: "news", about: "On the burner"},
        "/products": {name:"products", about: "It's all about the experience."},
        "/about": {name: "products", about: "Baked by human hands. AI is our little companion who whispers."}
    }

    return (
        <div className={S.centerContent}>
            <div className={S.wrapper}>
                <div className={S.title}>{data[location.pathname].name}</div>
                <div className={S.about}>{data[location.pathname].about ?? ""}</div>
            </div>
        </div>
    );
}