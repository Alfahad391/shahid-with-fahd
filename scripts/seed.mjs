// Turns data/clips.json into public/clips.json: the starting list for the main
// page (public/index.html). Runs automatically before every build.
import { readFileSync, writeFileSync } from "node:fs";

const { sections } = JSON.parse(readFileSync("data/clips.json", "utf8"));
const ORD = { "الأول": 1, "الثاني": 2, "الثالث": 3, "الرابع": 4, "الخامس": 5 };

let at = Date.now();
const items = [];
for (const s of sections) {
  const [show, part] = s.title.split(" – ");
  const n = ORD[(part || "").replace("الجزء ", "")];
  const prefix = n ? `${show} ${n}` : show;
  for (const c of s.clips) {
    items.push({
      id: `${s.id}-${c.youtube}`,
      name: `${prefix} – ${c.title}`,
      link: `https://www.youtube.com/watch?v=${c.youtube}`,
      cat: s.category,
      at: at--,
    });
  }
}
writeFileSync("public/clips.json", JSON.stringify(items, null, 1));
console.log(`public/clips.json: ${items.length} clips`);
