import * as fs from 'node:fs';
import * as path from 'node:path';

// Gate rule: /output/entry.txt must be a single museum placard sentence of UTF-8 text of 1-280 characters, not only whitespace.
const LINE = 'Television Remote Control, c. 2026. A palm-sized slab with forty-seven buttons, of which its household pressed three. It disappeared into sofas with such regularity that looking for it became the family\'s nightly ritual.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), LINE, 'utf8');
