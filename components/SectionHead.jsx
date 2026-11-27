// The heading block at the top of every section: eyebrow label, title (with an orange accent part)
// and an optional intro, left-aligned with the section content. `right` (a note or a button) is shown under the intro.
export default function SectionHead({ eyebrow, title, accent, intro, right, align = 'left' }) {
  return (
    <div className={`section-head ${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>
        {title} {accent && <span className="accent">{accent}</span>}
      </h2>
      {intro && <p className="intro">{intro}</p>}
      {right && (typeof right === 'string'
        ? <p className="note">{right}</p>
        : <div className="head-actions">{right}</div>)}
    </div>
  );
}
