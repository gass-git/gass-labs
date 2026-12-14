import S from "./styles/FullRowTextSegment.module.css";

export default function fullRowTextSegment({
  text,
  title = ``,
  titleTopMargin = `0px`,
}: {
  text: Array<string>;
  title?: string;
  titleTopMargin?: string;
}) {
  return (
    <>
      {title && <h2>{title}</h2>}

      <div className={S.fullRowText}>
        {text.map((paragraph: string, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}
