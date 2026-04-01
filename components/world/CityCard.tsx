import Link from "next/link";
import { District } from "@/data/types";

export default function CityCard({ district }: { district: District }) {
  return (
    <div className="rounded-lg border border-gold/30 bg-panel p-4">
      <h3 className="font-heading text-lg text-gold-light">{district.name}</h3>
      <p className="font-arabic text-sm text-parchment">{district.nameArabic}</p>
      <p className="mt-2 text-sm text-parchment/80">{district.description}</p>
      <div className="mt-4">
        {district.unlocked ? (
          <Link className="text-sm text-gold underline" href={`/district/${district.id}`}>
            Enter district
          </Link>
        ) : (
          <span className="text-xs text-parchment/50">Locked in V1</span>
        )}
      </div>
    </div>
  );
}
