'use client';
// Copies a link. iconOnly shows just the link icon (with an accessible label and a tooltip).
import { useState } from 'react';
import { LinkIcon } from './Icons';

export default function CopyLinkButton({ url, label = 'Copy link', className = 'btn btn-line btn-sm', iconOnly = false, doneLabel = 'Link copied' }) {
  const [status, setStatus] = useState(label);

  async function copy(e) {
    e.preventDefault(); e.stopPropagation();
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      const t = document.createElement('textarea');
      t.value = url; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch {}
      t.remove();
    }
    setStatus(ok ? doneLabel : 'Copy failed');
    setTimeout(() => setStatus(label), 2200);
  }

  if (iconOnly) {
    return (
      <button type="button" className="icon-btn" onClick={copy} aria-label={status} title={status}>
        <LinkIcon size={16} /><span className="copy-tip" aria-live="polite">{status !== label ? status : ''}</span>
      </button>
    );
  }
  return (
    <button type="button" className={className} onClick={copy}>
      <LinkIcon /> <span aria-live="polite">{status}</span>
    </button>
  );
}
