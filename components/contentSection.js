import style from "../styles/contentSection.module.css";

export function ContentSection({ title, textSections, children }) {
  return (
    <section className={style.contentSection}>
      <h2 className={style.title}>{title}</h2>
      <div>
        {textSections.map((textSection) => (
          <p key={textSection} className={style.text}>
            {textSection}
          </p>
        ))}
      </div>
      <div>{children}</div>
    </section>
  );
}
