import { QuranicWord } from "@/data/types";

export default function WordPanel({ word }: { word: QuranicWord | null }) {
  if (!word) return <p className="text-parchment/70">Tap a word to view grammar details.</p>;
  return (
    <div className="rounded border border-gold/30 bg-panel p-4 text-sm text-parchment">
      <p className="font-arabic text-xl text-gold-light">{word.arabic}</p>
      <p>Type: {word.type}</p>
      <p>Translation: {word.translation}</p>
      <p>I&apos;rab: {word.irab}</p>
      {word.root ? <p>Root: {word.root}</p> : null}
      {word.verbForm ? <p>Verb Form: {word.verbForm}</p> : null}
      {word.balaghaNote ? <p>Balagha: {word.balaghaNote}</p> : null}
    </div>
  );
}
