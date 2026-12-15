import S from "./index.module.css";
import machineImg from "../../assets/machine_01.png";
import vikingImg from "../../assets/viking_boy.png";
import IntroBox from "./components/IntroBox";

export default function About() {
  return (
    <div className={S.wrapper}>
      <h1>a software lab</h1>
      <div>
        <IntroBox />
      </div>

      <div>
        <h1>Craftmanship and Drive</h1>
        <div className={S.card}>
          <p>
            We believe software should be carefully handcrafted, thoughtfully
            designed and constructed by human programmers who understand what
            they create. AI has its place in our workflow, but as a companion
            rather than a replacement for human craftsmanship and understanding.
          </p>
          <div className={S.segmentWithImg}>
            <div className={S.imgWrapper}>
              <img src={machineImg} style={{ width: "200px" }} />
            </div>
            <div>
              <p>
                Full ownership of our codebases is a priority, which means
                having control over how they are built and making decisions that
                make sense to us, not simply catering to machines. Understanding
                our software is fundamental. We have little interest in black
                boxes or blindly trusting things we cannot explain.
              </p>
              <p>
                Money is not our primary driver. We just cant resist the
                temptation of crafting software.
              </p>
            </div>
          </div>
        </div>

        <h1>Creative Shield</h1>
        <div className={S.card}>
          <div className={S.segmentWithImg}>
            <div>
              <p>
                Good things need time. Just as an apple needs time to ripen
                before it can be enjoyed at its best, good software needs room
                to grow. We call this our creative shield: a conscious effort to
                protect our work from the constant pressure of the market,
                passing trends, competition, and the fear of being left behind.
                We don't want to rush simply because everyone else seems to be
                moving faster. We'd rather give ideas the time and attention
                they deserve.
              </p>
            </div>
            <div className={S.imgWrapper}>
              <img src={vikingImg} style={{ width: "120px" }} />
            </div>
          </div>
        </div>

        <h1>No Boundaries</h1>
        <div className={S.card}>
          <p>
            Confined to a particular kind of software, it makes us sad. If we
            have an idea we really desire to pursue such as a games, a web
            applications, a library, a tools, or something entirely different,
            we say yes.
          </p>
          <p>
            Above all, work should be fun and something we wake up happy about:
            why shouldn't work be fun ? it should, it is what we will do most in
            our lifes. we just need the right environment and beliefs so that we
            can do just that.
          </p>
          <p>
            With some softwares such as games our intent is to provide a unique
            experience. It is all about the experience at the end of the day.
          </p>
        </div>
      </div>
    </div>
  );
}
