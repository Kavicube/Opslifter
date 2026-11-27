// FAQ: contact card on the left, questions on the right (first one open), plus SEO:
//  · FAQPage structured data (JSON-LD), built from the same data/faq.json as the visible text,
//    so what search engines read always matches what visitors see.
//  · Each question is a real <h3> heading and has its own link (/#faq-<question>) that opens it.
// Edit questions and answers in data/faq.json only.
import faqs from '@/data/faq.json';
import { site, absoluteUrl } from '@/lib/content';
import { Icon } from '../Icons';
import FaqHash from './FaqHash';

// "Is our data secure?" -> "faq-is-our-data-secure"
export const faqId = (q) => `faq-${q.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

export default function FAQ() {
  const pageUrl = absoluteUrl('/');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: `${pageUrl}#faq`,
    name: `${site.name} FAQ`,
    inLanguage: 'en',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      url: `${pageUrl}#${faqId(q)}`,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-layout">
        <div className="faq-side">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">Questions</h2>
          <div className="ask-card">
            <span className="ic"><Icon name="calendar" size={20} /></span>
            <b>Still asking?</b>
            <p>A 30-minute call with the team, on your ServiceNow.</p>
            <a className="btn btn-orange btn-sm" href="/contact/" data-demo data-cta="faq_book">Book a demo</a>
          </div>
        </div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details key={q} id={faqId(q)} open={i === 0}>
              <summary><h3 className="faq-q">{q}</h3><span className="faq-icon" aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <FaqHash />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
