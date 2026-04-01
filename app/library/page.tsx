import AL_FATIHAH from "@/data/al-fatihah";
import type { AyahLesson } from "@/data/types";

export default function LibraryPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-8">
      <h1 className="font-heading text-3xl text-gold-light">Library</h1>
      <div className="rounded-lg border border-gold/30 bg-panel p-4 text-sm text-parchment">All content in The Islamic Rev is sourced from authenticated Islamic scholarship. If you notice an error, please report it. We take accuracy in religious content with the utmost seriousness.</div>
      <div className="grid gap-4 md:grid-cols-2">{AL_FATIHAH.map((lesson: AyahLesson) => (<article key={lesson.ayahNumber} className="rounded-lg border border-gold/20 bg-panel p-4"><h2 className="font-heading text-lg text-gold-light">Al-Fatihah Ayah {lesson.ayahNumber}</h2><p className="font-arabic text-parchment">{lesson.arabic}</p><p className="mt-1 text-sm text-parchment/80">Translation source: {lesson.translationSource}</p></article>))}</div>
    </main>
  );
}
