"use client";

import { useMemo, useRef, useState } from "react";

type Clip = { title: string; youtube: string };
type Section = { id: string; title: string; category: string; clips: Clip[] };

const TABS = [
  { id: "all", label: "الكل" },
  { id: "series", label: "المسلسلات" },
  { id: "shows", label: "البرامج" },
];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export default function Library({ sections }: { sections: Section[] }) {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [playing, setPlaying] = useState<{ clip: Clip; section: string } | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const shown = useMemo(() => {
    const term = q.trim();
    return sections
      .filter((s) => tab === "all" || s.category === tab)
      .map((s) => ({
        ...s,
        clips: term
          ? s.clips.filter((c) => c.title.includes(term) || s.title.includes(term))
          : s.clips,
      }))
      .filter((s) => s.clips.length);
  }, [sections, tab, q]);

  const open = (clip: Clip, section: string) => {
    setPlaying({ clip, section });
    dlg.current?.showModal();
  };
  const close = () => dlg.current?.close();

  return (
    <>
      <div className="bar">
        <div className="tabs" role="group" aria-label="الأقسام">
          {TABS.map((t) => (
            <button key={t.id} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="ابحث عن حلقة"
          aria-label="ابحث عن حلقة"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {shown.length === 0 && <p className="empty">ما فيه حلقة بهذا الاسم.</p>}

      {shown.map((s) => (
        <section className="sec" key={s.id}>
          <h2>{s.title}</h2>
          <div className="grid">
            {s.clips.map((c) => (
              <button
                className="card"
                key={c.youtube}
                onClick={() => open(c, s.title)}
                aria-label={`شاهد ${c.title}`}
              >
                <div className="thumb" style={{ backgroundImage: `url(${thumb(c.youtube)})` }}>
                  <i aria-hidden="true">▶</i>
                </div>
                <h3>{c.title}</h3>
              </button>
            ))}
          </div>
        </section>
      ))}

      <dialog ref={dlg} onClose={() => setPlaying(null)} aria-label={playing?.clip.title}>
        {playing && (
          <>
            <div className="ptop">
              <h3>
                {playing.section} · {playing.clip.title}
              </h3>
              <a href={watch(playing.clip.youtube)} target="_blank" rel="noopener noreferrer">
                افتح في يوتيوب
              </a>
              <button onClick={close}>إغلاق</button>
            </div>
            <iframe
              className="frame"
              src={`https://www.youtube-nocookie.com/embed/${playing.clip.youtube}?autoplay=1&rel=0`}
              title={playing.clip.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </>
        )}
      </dialog>
    </>
  );
}
