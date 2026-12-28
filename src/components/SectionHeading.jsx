export function SectionHeading({ eyebrow, title, text, align = 'left', headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;

  return (
    <header className={`section-heading section-heading--${align}`}>
      <div className="section-heading__title">
        {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
        <Heading>{title}</Heading>
      </div>
      {text && <p className="section-heading__text">{text}</p>}
    </header>
  );
}
