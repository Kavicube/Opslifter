'use client';
// Landing page only: a small sticky panel on the right edge, centred vertically.
// TRY scrolls to the live interactive demo; CONTACT opens the Book-a-demo form,
// which emails opslifter@cubesimple.com (see public/demo-request.php).
import { Icon } from './Icons';

export default function StickyActions() {
  const tryDemo = (e) => {
    e.preventDefault();
    const el = document.getElementById('live-demo');
    if (!el) { window.location.href = '/#live-demo'; return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('ix-flash'); void el.offsetWidth; el.classList.add('ix-flash');
    setTimeout(() => el.querySelector('[role=tab][aria-selected=true]')?.focus({ preventScroll: true }), 600);
  };
  const contact = () => {
    window.dispatchEvent(new CustomEvent('open-demo', { detail: { source: 'Contact (sticky button)' } }));
  };
  // Secondary actions: navy icons, not orange (orange is kept for the "Book a demo" CTA).
  // Clicks are tracked by the global data-cta listener in Analytics.jsx.
  return (
    <aside className="sticky-actions" aria-label="Quick actions">
      <a href="/#live-demo" onClick={tryDemo} className="sa-btn" data-cta="sticky_try">
        <span className="sa-l">Try</span>
        <span className="sa-ic"><Icon name="play" size={22} /></span>
      </a>
      <span className="sa-sep" aria-hidden="true" />
      <button type="button" onClick={contact} className="sa-btn" aria-label="Contact us" data-cta="sticky_contact">
        <span className="sa-l">Contact</span>
        <span className="sa-ic"><Icon name="headset" size={22} /></span>
      </button>
    </aside>
  );
}
