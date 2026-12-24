import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gravityWhPerKg, tonnesForKwh } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const t75 = tonnesForKwh(75, 100, 0.85);
fs.writeFileSync(path.join(root, 'results/results.csv'), ['medium,wh_per_kg', ...data.media.map(m=>`${m.id},${m.wh_kg}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Gravity Bricks vs. Lithium Mass', '',
  `Lifting **1 kg of concrete 100 m** stores just **${gravityWhPerKg(100,1).toFixed(3)} Wh**. Matching one **75 kWh EV battery (~0.45 t LFP)** at 85% round-trip efficiency demands **${t75.toFixed(0)} tonnes of concrete** lifted 100 m — roughly **${(t75/0.45).toFixed(0)}× heavier** than the battery pack.`, '',
  '## What This Calculation Cannot Say',
  '- Cheap local water (pumped hydro) wins because natural mountains supply height and free reservoirs at massive MWh scale.',
  '- Concrete towers excel mainly on zero calendar degradation and abundant materials, not compactness.', ''
].join('\n'));
console.log('Wrote gravity brick results');
