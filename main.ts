import * as fs from 'node:fs';
import * as path from 'node:path';

// Gate requirement: /output/entry.txt must be UTF-8 text of 1-280 characters, not only whitespace.
const LINE = 'Television Remote Control, c. 2026. A palm-sized slab with forty-seven buttons, of which its household pressed three. It disappeared into sofas with such regularity that looking for it became the family\'s nightly ritual.';

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, 'entry.txt'), LINE, 'utf8');
