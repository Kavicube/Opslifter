'use client';
// Top bar: logo, menu, "3-min demo" + "Book a demo". Shrinks on scroll, shows a read-progress bar,
// and underlines the section currently on screen (aria-current="location").
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/content';
import compare from '@/data/compare.json';
import explore from '@/data/explore.json';
import { MenuIcon, PlayIcon, Icon } from './Icons';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

// Product menu (screen 9): the topic pages, from data/explore.json (also used by the home "Pick a topic" cards).
const PRODUCT = explore.pages.filter((p) => !['/use-cases/', '/videos/'].includes(p.href));
const NAV = [
  ['Use cases', '/use-cases/', null],
  ['Pricing', '/#pricing', 'pricing'],
  ...(compare.published ? [['Compare', '/compare/', null]] : []),
  ['Security', '/security/', null],
  // Desktop uses the "3-min demo" button only (tracker #29); this link shows in the phone menu.
  ['Demos', '/videos/', null, 'only-sm'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const [active, setActive] = useState(null);
  const [menu, setMenu] = useState(false);
  const dropRef = useRef(null);
  const pathname = usePathname();

  // Scroll work is throttled to one update per animation frame. The progress bar is moved directly
  // (no React re-render per frame); React state only changes when "scrolled" flips.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrolled(h.scrollTop > 12);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Product menu: close on route change, Escape, or a click outside it.
  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const out = (e) => { if (!dropRef.current?.contains(e.target)) setMenu(false); };
    const esc = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); };
  }, [menu]);

  useEffect(() => {
    if (pathname !== '/') { setActive(null); return; }
    const ids = NAV.map((n) => n[2]).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return;
    // A section is "current" while it crosses a thin band in the viewport. The band sits SPY_EARLY px
    // below the middle of the screen, so a section lights up ~200px before its heading reaches mid-screen.
    const SPY_EARLY = 200;
    let io;
    const build = () => {
      io?.disconnect();
      io = undefined;
      const h = window.innerHeight;
      // A hidden tab, prerender or link preview can report a 0px (or tiny) viewport. A negative margin
      // ("--8px") makes IntersectionObserver throw, which used to blank the whole page. Skip until the
      // window has a real size; the resize listener below builds the observer once it does.
      if (!(h >= 50)) return;
      const top = Math.max(0, Math.min(h - 8, Math.round(h * 0.45) + SPY_EARLY));
      const bottom = Math.max(0, h - top - Math.round(h * 0.05));
      const seen = new Map();
      try {
        io = new IntersectionObserver((entries) => {
          entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
          setActive(ids.find((id) => seen.get(id)) || null);
        }, { rootMargin: `-${top}px 0px -${bottom}px 0px` });
      } catch {
        return; // the menu highlight is a nice-to-have: never let it break the page
      }
      els.forEach((el) => io.observe(el));
    };
    build();
    let t = 0;
    const onResize = () => { clearTimeout(t); t = setTimeout(build, 200); };
    window.addEventListener('resize', onResize);
    return () => { io?.disconnect(); clearTimeout(t); window.removeEventListener('resize', onResize); };
  }, [pathname]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label={`${site.name} home`}>
          <Logo fetchPriority="high" />
        </Link>
        <nav className={`nav${open ? ' open' : ''}`} id="site-nav" aria-label="Main">
          <div className={`nav-drop${menu ? ' show' : ''}`} ref={dropRef}>
            <button type="button" className="nav-drop-btn" aria-expanded={menu} aria-controls="product-menu"
              aria-current={PRODUCT.some((p) => pathname.startsWith(p.href)) ? 'page' : undefined}
              onClick={() => setMenu(!menu)}>
              Product <Icon name="chevronDown" size={16} stroke={2.4} />
            </button>
            <div className="mega" id="product-menu">
              <ul>
                {PRODUCT.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} onClick={() => { setMenu(false); setOpen(false); }} data-cta={`menu_${p.href.replace(/\//g, '')}`}>
                      <span className="mega-ic"><Icon name={p.icon} size={20} /></span>
                      <span><b>{p.title}</b><small>{p.text}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="mega-try" href="/#live-demo" onClick={() => { setMenu(false); setOpen(false); }}>
                <b>Try it now</b><small>The 3-level live demo on the home page.</small>
                <span>Start the demo <Icon name="arrowRight" size={16} /></span>
              </Link>
            </div>
          </div>
          {NAV.map(([label, href, id, cls]) => {
            const current = id ? active === id : pathname.startsWith(href);
            return (
              <Link key={href} href={href} className={cls} onClick={() => setOpen(false)}
                aria-current={current ? (id ? 'location' : 'page') : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="header-cta">
          <ThemeToggle />
          <Link className="btn btn-line btn-sm hide-sm" href="/videos/" data-cta="header_watch"><PlayIcon size={14} color="currentColor" /> 3-min demo</Link>
          <a className="btn btn-orange btn-sm" href="/contact/" data-demo data-cta="header_book">Book a demo</a>
          <button className="menu-btn" type="button" aria-label="Menu" aria-expanded={open}
            aria-controls="site-nav" onClick={() => setOpen(!open)}>
            <MenuIcon />
          </button>
        </div>
      </div>
      <span className="read-progress" ref={bar} aria-hidden="true" />
    </header>
  );
}
