import tubesRackImg from "../assets/tubes_rack.png"
import S from "./styles/IntroBox.module.css"

export default function introBox(){
    return (
      <div className={S.card}>
        <div>
          <div className={S.title}>A Software Laboratory</div>
        </div>
  
        <div className={S.introBody}>
          <div className={S.textWrapper}>
            <p> 
              The word "Lab" within our brand name is no coincidence, it
              reflects a part of who we are and how we work. This is
              a place driven by experimentation, exploration, and ideas.
            </p>
          </div>
          <div className={S.imageWrapper}>
            <img src={tubesRackImg} />
          </div>
        </div>
      </div>
    )
  }