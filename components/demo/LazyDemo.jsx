'use client';
// Loads the interactive hero demo only when it is about to be seen (within 300px of the screen),
// and then only when the browser is idle. Until then a same-size placeholder holds its space, so
// nothing shifts. This keeps the demo's large DOM and its JavaScript out of the first page load,
// which was the biggest source of main-thread blocking on phones.
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const Skeleton = () => (
  <div className="ix ix-skel" aria-hidden="true">
    <div className="seg"><span /><span /><span /><span /></div>
    <div className="ix-frame"><div className="ix-bar"><span className="ix-dots"><i /><i /><i /></span></div><div className="ix-panel" /></div>
    <p className="ix-note">Sample data. Nothing you click here changes a real system.</p>
  </div>
);

const InteractiveDemo = dynamic(() => import('./InteractiveDemo'), { ssr: false, loading: Skeleton });

export default function LazyDemo() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let idle = 0; let t = 0;
    const mount = () => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(() => setShow(true), { timeout: 1200 });
      else t = setTimeout(() => setShow(true), 200);
    };
    if (!('IntersectionObserver' in window)) { mount(); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); mount(); }
    }, { rootMargin: '300px 0px' });
    io.observe(ref.current);
    return () => { io.disconnect(); if (idle) window.cancelIdleCallback?.(idle); clearTimeout(t); };
  }, []);
  // id="try": the side-rail "Try" button scrolls here (and that scroll is what mounts the demo).
  return <div className="ix-lazy" id="try" ref={ref}>{show ? <InteractiveDemo /> : <Skeleton />}</div>;
}
