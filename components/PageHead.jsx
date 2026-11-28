// Top of a topic page: eyebrow + one short H1 line (+ optional intro). Sections follow with their own headings.
export default function PageHead({ eyebrow, title, accent, intro }) {
  return (
    <section className="page-head topic-head">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title} {accent && <span className="accent">{accent}</span>}</h1>
          {intro && <p className="intro">{intro}</p>}
        </div>
      </div>
    </section>
  );
}
