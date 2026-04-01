import Link from "next/link";
import { notFound } from "next/navigation";
import ScholarLight from "@/components/shared/ScholarLight";
import { districts } from "@/data/districts";

export default async function DistrictPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const district = districts.find((d) => d.id === id);
  if (!district) return notFound();

  const comingSoon = !district.unlocked || ["suq", "zawiya", "sirah"].includes(id);

  return (
    <main className="mx-auto max-w-4xl space-y-5 px-6 py-8">
      <h1 className="font-heading text-3xl text-gold-light">{district.name}</h1>
      <p className="font-arabic text-parchment">{district.nameArabic}</p>
      <p className="text-parchment/90">{district.description}</p>

      {comingSoon ? (
        <div className="rounded-lg border border-gold/30 bg-panel p-6 text-parchment">This district is planned and reserved for future release.</div>
      ) : (
        <div className="space-y-4 rounded-lg border border-gold/30 bg-panel p-6">
          <ScholarLight name={district.scholar ?? "Scholar"} size="lg" />
          <p className="text-sm text-parchment/80">Primary source: {district.source}</p>
          <Link href="/halaqa/al-fatihah/1/grammar" className="text-gold underline">Begin Al-Fatihah Ayah 1 Halaqa</Link>
        </div>
      )}
    </main>
  );
}
