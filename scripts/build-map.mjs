// Builds simplified SVG paths for Egypt's 27 governorates from Natural Earth (public domain).
// Tiran & Sanafir islands are excluded (transferred to Saudi Arabia under the 2016 agreement).
import fs from 'node:fs';
import { geoMercator, geoPath } from 'd3-geo';
const src = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const W = 1000, H = 1000;
for (const f of src.features) {
  if (f.properties.iso_3166_2 === 'EG-JS') f.geometry.coordinates = f.geometry.coordinates.slice(0, 1);
}
const proj = geoMercator().fitExtent([[20, 20], [W - 20, H - 20]], src);
const path = geoPath(proj).digits(1);
const out = src.features.map((f) => {
  const [cx, cy] = path.centroid(f);
  return { id: f.properties.iso_3166_2, d: path(f), cx: Math.round(cx), cy: Math.round(cy) };
});
const meta = { w: W, h: H, k: proj.scale(), tx: proj.translate()[0], ty: proj.translate()[1] };
fs.writeFileSync('src/data/egypt-map.json', JSON.stringify({ meta, regions: out }));
console.log('regions', out.length, 'bytes', fs.statSync('src/data/egypt-map.json').size, meta);
