// The heading block at the top of every section: eyebrow label, title (with an orange accent part)
// and an optional intro, left-aligned with the section content. `right` (a note or a button) is shown under the intro.
// `as="h1"` when this block is the page title (one H1 per page for search engines); it looks the same as h2.
export default function SectionHead({ eyebrow, title, accent, intro, right, align = 'left', as: Tag = 'h2' }) {
  return (
    <div className={`section-head ${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className={Tag === 'h2' ? undefined : 'sh-title'}>
        {title} {accent && <span className="accent">{accent}</span>}
      </Tag>
      {intro && <p className="intro">{intro}</p>}
      {right && (typeof right === 'string'
        ? <p className="note">{right}</p>
        : <div className="head-actions">{right}</div>)}
    </div>
  );
}
