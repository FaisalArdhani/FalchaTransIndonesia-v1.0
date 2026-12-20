export function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      <div className="section-heading__title">
        {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {text && <p className="section-heading__text">{text}</p>}
    </header>
  );
}