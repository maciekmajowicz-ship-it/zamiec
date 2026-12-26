import sharp from 'sharp'; const [out, ...f] = process.argv.slice(2); const w = 960, h = 540, c = 2, r = Math.ceil(f.length / c);
await sharp({ create: { width: w * c, height: h * r, channels: 3, background: '#000' } }).composite(await Promise.all(f.map(async (x, i) => ({ input: await sharp(x).resize(w, h).png().toBuffer(), left: (i % c) * w, top: Math.floor(i / c) * h })))).png().toFile(out);
