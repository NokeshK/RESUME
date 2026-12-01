import fs from 'node:fs';
import path from 'node:path';

const EXTERNAL_DROPBOX = '/Users/nokeshkothagundla/Desktop/untitled folder';
const PUBLIC_DOCS_DIR = path.resolve(process.cwd(), 'public', 'documents');
const MANIFEST_PATH = path.resolve(process.cwd(), 'src', 'data', 'sharedDocuments.json');

fs.mkdirSync(PUBLIC_DOCS_DIR, { recursive: true });

const copied = [];

try {
  if (fs.existsSync(EXTERNAL_DROPBOX)) {
    for (const entry of fs.readdirSync(EXTERNAL_DROPBOX, { withFileTypes: true })) {
      if (entry.isFile() && /\.(pdf|docx?|txt|png|jpg|jpeg)$/i.test(entry.name)) {
        const src = path.join(EXTERNAL_DROPBOX, entry.name);
        const dest = path.join(PUBLIC_DOCS_DIR, entry.name);
        fs.copyFileSync(src, dest);
        copied.push(entry.name);
      }
    }
  }
} catch (err) {
  console.warn(`Skipped external folder (${EXTERNAL_DROPBOX}): ${err.message}`);
}

const files = fs
  .readdirSync(PUBLIC_DOCS_DIR, { withFileTypes: true })
  .filter((d) => d.isFile() && !d.name.startsWith('.'))
  .map((d) => {
    const stat = fs.statSync(path.join(PUBLIC_DOCS_DIR, d.name));
    return {
      filename: d.name,
      title: d.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '),
      url: `/documents/${encodeURIComponent(d.name)}`,
      sizeKb: Math.max(1, Math.round(stat.size / 1024)),
      updatedAt: stat.mtime.toISOString(),
    };
  });

fs.writeFileSync(MANIFEST_PATH, JSON.stringify({ syncedFrom: EXTERNAL_DROPBOX, files }, null, 2) + '\n');
console.log(`Synced ${copied.length} file(s) from drop folder. Total public documents: ${files.length}.`);
