import S from "./styles/Footer.module.css";

export default function Footer() {
  return (
    <div className={S.container}>
      <div>© GassLabs 2026</div>
      <div>Software Crafted by Humans | Aid by AI</div>
      <a href="#">Our stand on AI</a>
    </div>
  );
}
