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
      base: true,
      ...(c.poster && { poster: c.poster }),
      ...(c.wide && { wide: c.wide }),
      at: at--,
    });
  }
}
// Live channels: added to the site's "قنوات مباشرة" section and written as an
// IPTV playlist (public/channels.m3u8) for VLC or any IPTV app.
const { channels } = JSON.parse(readFileSync("data/channels.json", "utf8"));
let m3u = "#EXTM3U\n";
channels.forEach((ch, i) => {
  if (ch.web !== false) items.push({ id: `live-${ch.name}`, name: ch.name, stream: ch.url, cat: "live", base: true, at: at-- });
  m3u += `#EXTINF:-1 group-title="${ch.group}",${ch.name}\n${ch.url}\n`;
});
writeFileSync("public/channels.m3u8", m3u);

writeFileSync("public/clips.json", JSON.stringify(items, null, 1));
console.log(`public/clips.json: ${items.length} items, public/channels.m3u8: ${channels.length} channels`);

// Control panel file: same page as index.html, opening straight on the panel.
const page = readFileSync("public/index.html", "utf8")
  .replace("<title>شاهد مع الفهد</title>", "<title>لوحة تحكم الفهد</title>")
  .replace("if(location.hash==='#panel')view='panel';", "view='panel';");
if (!page.includes("view='panel';\nwindow")) throw new Error("panel.html: marker not found");
writeFileSync("public/panel.html", "<!-- هذا الملف ينبني لحاله من index.html، عدّل index.html بدال هذا -->\n" + page);
console.log("public/panel.html written");
