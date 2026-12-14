import {
  ArrowRight,
  BadgeCheck,
  CirclePlay,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { SiteFooter, SiteHeader } from "@/components/site-layout";

const videoUrls = {
  french: "/francais.mp4",
  english: "/english.mp4",
};

const frenchPoints = [
  "Écrire seulement le nom du produit pour obtenir des résultats précis (ex: Ventilateur Dyson, iPhone 15 Pro Max , Gucci Ophidia, )",
  "Garder la recherche la plus courte possible pour obtenir les meilleurs résultats ( Aucun adjectifs, aucun mot inutile )",
  "Activer la localisation pour obtenir des résultats adaptés à votre région",
];

const englishPoints = [
  "Type only the product name to get accurate results (ex: Dyson Fan, iPhone 15 Pro Max, Gucci Ophidia, )",
  "Keep the search as short as possible to get the best results (No adjectives, no unnecessary words)",
  "Enable location to get results tailored to your region",
];

function VideoPanel({ label, videoUrl }: { label: string; videoUrl: string }) {
  return (
    <div className="relative mx-auto aspect-[4/4.05] w-full max-w-[460px] overflow-hidden rounded-2xl border border-blue-300/15 bg-[#07111f] shadow-[0_24px_80px_rgba(2,6,23,0.32)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.28),transparent_34%),linear-gradient(135deg,rgba(14,165,233,0.12),transparent_45%)]" />
      <div className="absolute inset-x-6 top-6 z-10 flex items-center justify-between"></div>

      <div className="relative flex h-full min-h-[280px] items-center justify-center">
        {videoUrl ? (
          <video
            src={videoUrl}
            className="absolute inset-0 h-full w-full object-cover"
            controls
            preload="metadata"
            playsInline
          >
            Votre navigateur ne supporte pas la lecture vidéo.
          </video>
        ) : (
          <div
            className="group flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_18px_50px_rgba(14,165,233,0.22)] backdrop-blur"
            aria-label={label}
          >
            <CirclePlay className="h-10 w-10" />
          </div>
        )}
      </div>
    </div>
  );
}

function PointList({ points }: { points: string[] }) {
  return (
    <ul className="mt-7 space-y-3">
      {points.map((point) => (
        <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-300" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ExplicationPage() {
  return (
    <div className="min-h-screen bg-[#07111f] text-white">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Comprendre BanditPrice en quelques secondes
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              BanditPrice vous aide à trouver rapidement les meilleurs prix en
              regroupant des résultats utiles pour vos achats. L'objectif est de
              comparer plus vite, choisir plus clairement et éviter de perdre du
              temps entre plusieurs sites.
            </p>
            <PointList points={frenchPoints} />
          </div>

          <VideoPanel
            label="Présentation BanditPrice en français"
            videoUrl={videoUrls.french}
          />
        </section>

        <section className="grid gap-8 border-t border-white/10 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <VideoPanel
            label="BanditPrice overview in English"
            videoUrl={videoUrls.english}
          />

          <div className="lg:pl-6">
            <h1 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
              A clear way to compare prices
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              BanditPrice brings shopping results into one focused experience so
              users can compare offers, review prices, and move toward the
              retailer when they are ready. It is built for simple product
              searches, vehicle-related searches, and construction material
              comparisons.
            </p>
            <PointList points={englishPoints} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
