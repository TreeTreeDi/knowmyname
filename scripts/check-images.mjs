import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const violations = [];

function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (extname(entry.name).toLowerCase() === '.svg') {
      violations.push(`SVG file forbidden in post images: ${full}`);
    }
  }
}

walk('public/images');

const postsDir = 'src/content/posts';
if (existsSync(postsDir)) {
  for (const entry of readdirSync(postsDir, { withFileTypes: true })) {
    if (!entry.isFile() || !/\.(md|mdx)$/i.test(entry.name)) continue;
    const full = join(postsDir, entry.name);
    const text = readFileSync(full, 'utf8');
    const matches = text.match(/!\[[^\]]*\]\([^)]+\.svg(?:\?[^)]*)?\)|!\[\[[^\]]+\.svg[^\]]*\]\]/gi);
    if (matches) {
      violations.push(`SVG embed forbidden in ${full}: ${matches.join(', ')}`);
    }
  }
}

if (violations.length > 0) {
  console.error('[check-images] Taste gate failed (see DESIGN.md — use Nano Banana instead of hand-written SVG):');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}
