// Reads the real length of each demo MP4 (from the file's "mvhd" header, no ffmpeg needed) and
// writes it into data/videos.json as "seconds" and "duration" (m:ss, rounded down, the same way
// the browser's player shows it). Runs automatically before `npm run build`; or run `npm run durations`.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const dataFile = path.join(root, 'data', 'videos.json');

function mp4Seconds(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const size = fs.fstatSync(fd).size;
    const read = (pos, n) => { const b = Buffer.alloc(n); fs.readSync(fd, b, 0, n, pos); return b; };
    const find = (start, end, type) => {
      for (let p = start; p < end;) {
        const h = read(p, 16);
        let len = h.readUInt32BE(0), head = 8;
        if (len === 1) { len = Number(h.readBigUInt64BE(8)); head = 16; }
        if (len === 0) len = end - p;
        if (len < 8) return null;
        if (h.toString('latin1', 4, 8) === type) return { at: p, len, head };
        p += len;
      }
      return null;
    };
    const moov = find(0, size, 'moov');
    const mvhd = moov && find(moov.at + moov.head, moov.at + moov.len, 'mvhd');
    if (!mvhd) return null;
    const b = read(mvhd.at + mvhd.head, 32);
    const [scale, dur] = b[0] === 1 ? [b.readUInt32BE(20), Number(b.readBigUInt64BE(24))] : [b.readUInt32BE(12), b.readUInt32BE(16)];
    return scale ? dur / scale : null;
  } finally { fs.closeSync(fd); }
}

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const videos = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
let changed = false;
for (const v of videos) {
  if (v.provider !== 'file' || !v.src) continue;
  const file = path.join(root, 'public', v.src);
  if (!fs.existsSync(file)) { console.warn(`[durations] missing ${v.src}, keeping "${v.duration}"`); continue; }
  const secs = mp4Seconds(file);
  if (!secs) { console.warn(`[durations] could not read ${v.src}`); continue; }
  const seconds = Math.round(secs * 10) / 10;
  const duration = fmt(secs);
  if (v.duration !== duration || v.seconds !== seconds) {
    console.log(`[durations] ${v.slug}: ${v.duration || '-'} → ${duration} (${seconds}s)`);
    Object.assign(v, { duration, seconds });
    changed = true;
  }
}
if (changed) fs.writeFileSync(dataFile, JSON.stringify(videos, null, 2));
else console.log('[durations] all labels match the video files');
