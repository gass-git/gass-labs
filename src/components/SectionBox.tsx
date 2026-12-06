import type { SectionBox } from "../types"
import S from "./styles/SectionBox.module.css"

export default function SectionBox({data}: {data: SectionBox}){
    const {title, about} = data
    
    return (
        <div className={S.centerContent}>
            <div className={S.wrapper}>
                <div className={S.title}>{title}</div>
                <div className={S.about}>{about}</div>
            </div>
        </div>
    );
}