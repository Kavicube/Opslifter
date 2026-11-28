'use client';
// Phones only: a sticky bar with "Book a demo" that appears once the hero is out of view.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PlayIcon } from './Icons';

export default function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // Throttled to one check per animation frame; only touches React state when the answer changes.
    let raf = 0;
    const foot = document.querySelector('.site-footer');
    const check = () => {
      raf = 0;
      const nearFoot = foot && foot.getBoundingClientRect().top < window.innerHeight;
      setShow(window.scrollY > 560 && !nearFoot);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className={`mobile-cta${show ? ' show' : ''}`} aria-hidden={!show}>
      <Link className="btn btn-line" href="/videos/" tabIndex={show ? 0 : -1} data-cta="mobile_demo"><PlayIcon size={14} color="currentColor" /> Demo</Link>
      <a className="btn btn-orange" href="/contact/" data-demo tabIndex={show ? 0 : -1} data-cta="mobile_book">Book a demo</a>
    </div>
  );
}
