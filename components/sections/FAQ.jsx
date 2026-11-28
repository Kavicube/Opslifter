// FAQ (home page, right after Pricing): the top 5 questions first (first one open), the rest behind
// "See all N questions". Plus SEO:
//  · FAQPage structured data (JSON-LD), built from the same data/faq.json as the visible text,
//    so what search engines read always matches what visitors see (all questions, also the folded ones).
//  · Each question is a real <h3> heading and has its own link (/#faq-<question>) that opens it.
// Edit questions and answers in data/faq.json; pick the top 5 in TOP below.
import faqs from '@/data/faq.json';
import { site, absoluteUrl } from '@/lib/content';
import FaqHash from './FaqHash';

// "Is our data secure?" -> "faq-is-our-data-secure"
export const faqId = (q) => `faq-${q.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

// The 5 questions shown first, in this order (must match data/faq.json exactly).
const TOP = [
  'What does OpsLifter cost?',
  'Can the AI change things on its own?',
  'Is our data secure?',
  'How long does it take to go live?',
  'Does OpsLifter replace ServiceNow?',
];

const Item = ({ q, a, open }) => (
  <details id={faqId(q)} open={open}>
    <summary><h3 className="faq-q">{q}</h3><span className="faq-icon" aria-hidden="true" /></summary>
    <p>{a}</p>
  </details>
);

export default function FAQ() {
  const top = TOP.map((t) => faqs.find(([q]) => q === t)).filter(Boolean);
  const rest = faqs.filter(([q]) => !TOP.includes(q));
  const pageUrl = absoluteUrl('/');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: `${pageUrl}#faq`,
    name: `${site.name} FAQ`,
    inLanguage: 'en',
    mainEntity: [...top, ...rest].map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      url: `${pageUrl}#${faqId(q)}`,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  return (
    <section className="section faq-sec" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-wrap">
        <div className="section-head center">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">Top <span className="accent">questions</span></h2>
        </div>
        <div className="faq">
          {top.map(([q, a], i) => <Item key={q} q={q} a={a} open={i === 0} />)}
          {rest.length > 0 && (
            <details className="faq-more">
              <summary className="faq-more-btn">
                <span className="faq-more-show">See all {faqs.length} questions</span>
                <span className="faq-more-hide">Show fewer</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              {rest.map(([q, a]) => <Item key={q} q={q} a={a} />)}
            </details>
          )}
        </div>
        <p className="faq-ask">Still asking? <a href="/contact/" data-demo data-cta="faq_book">Book a 30-minute call</a> on your ServiceNow.</p>
      </div>
      <FaqHash />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
