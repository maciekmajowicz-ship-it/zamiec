import fs from 'fs'; import { createHash } from 'crypto';
const h = createHash('sha1'); for (const f of ['sdf', 'cabin', 'detale']) h.update(fs.readFileSync('src/' + f + '.ts', 'utf8').replace(/\r/g, ''));
export default { base: './', define: { __BRYLY__: JSON.stringify(h.digest('hex').slice(0, 12)) }, server: { port: 5290, strictPort: true }, preview: { port: 5291, strictPort: true }, build: { chunkSizeWarningLimit: 2000 } }
