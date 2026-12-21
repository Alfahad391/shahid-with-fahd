import Library from "../Library";
import data from "../../data/clips.json";

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="moon" aria-hidden="true" />
        <h1>شاهد مع الفهد</h1>
        <p>مسلسلات وبرامج رمضان</p>
      </header>
      <main className="wrap">
        <Library sections={data.sections} />
      </main>
      <footer>
        الحلقات تُعرض من يوتيوب. لإضافة حلقة جديدة عدّل ملف data/clips.json
      </footer>
    </>
  );
}
