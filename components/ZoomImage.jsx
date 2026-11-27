'use client';
// A screenshot that opens full size in a dialog when clicked (Esc or click outside closes it).
// `children` (e.g. numbered hotspots, positioned in %) are drawn on both the small and the zoomed image.
import { useRef } from 'react';
import Picture from './Picture';
import { Icon } from './Icons';

export default function ZoomImage({ src, alt, children }) {
  const ref = useRef(null);
  const close = () => ref.current?.close();
  return (
    <>
      <div className="zoom-wrap">
        <button type="button" className="zoom-btn" onClick={() => ref.current?.showModal()} aria-label={`Zoom: ${alt}`}>
          <Picture src={src} alt={alt} width="1200" height="597" />
          <span className="zoom-hint"><Icon name="zoom" size={16} /> Zoom</span>
        </button>
        {children}
      </div>
      <dialog ref={ref} className="zoom-dialog" onClick={(e) => { if (e.target === ref.current) close(); }}>
        <button type="button" className="demo-x" aria-label="Close" onClick={close}>×</button>
        <div className="zoom-full">
          <Picture src={src} alt={alt} width="1200" height="597" loading="eager" />
          {children}
        </div>
      </dialog>
    </>
  );
}
