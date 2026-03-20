function SectionTitle({ eyebrow, title, text, align = "left" }) {
  return (
    <div className={`section-title section-title-${align}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

export default SectionTitle;
