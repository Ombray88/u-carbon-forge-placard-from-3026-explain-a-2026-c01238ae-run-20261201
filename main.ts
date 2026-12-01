import * as fs from 'node:fs';
import * as path from 'node:path';
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not only whitespace. This line is 220 characters.
const LINE = 'Television Remote Control, c. 2026. A palm-sized slab with forty-seven buttons, of which its household pressed three. It disappeared into sofas with such regularity that looking for it became the family\'s nightly ritual.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE, 'utf8');
