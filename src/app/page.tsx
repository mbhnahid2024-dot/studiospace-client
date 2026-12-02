import Link from "next/link";

import { BecomeHost } from "@/components/home/become-host";
import { Faq } from "@/components/home/faq";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { Guarantee } from "@/components/home/guarantee";
import { HeroSlider } from "@/components/home/hero-slider";
import { HowItWorks } from "@/components/home/how-it-works";

const CATS = [
  {
    name: "Photo Studio",
    title: "Photo Studios",
    desc: "Cyclorama walls and natural light",
    icon: "📸",
    g: "from-pink-500 to-rose-400",
  },
  {
    name: "Film Stage",
    title: "Sound Stages",
    desc: "Large stages for film and video",
    icon: "🎬",
    g: "from-indigo-500 to-blue-400",
  },
  {
    name: "Podcast Lounge",
    title: "Podcast Rooms",
    desc: "Treated rooms for clear audio",
    icon: "🎙️",
    g: "from-amber-500 to-orange-400",
  },
  {
    name: "Music Suite",
    title: "Music Suites",
    desc: "Recording and rehearsal spaces",
    icon: "🎵",
    g: "from-emerald-500 to-teal-400",
  },
  {
    name: "Art Workshop",
    title: "Art Workshops",
    desc: "Open studios for makers",
    icon: "🎨",
    g: "from-purple-500 to-fuchsia-400",
  },
];

function CategoryCards() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-6 text-2xl font-bold">Explore by Category</h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {CATS.map((c) => (
          <Link
            key={c.name}
            href={`/studios?category=${encodeURIComponent(c.name)}`}
            className={`group rounded-2xl bg-gradient-to-br ${c.g} p-6 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl`}
          >
            <div className="text-4xl transition group-hover:scale-110">
              {c.icon}
            </div>

            <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>

            <p className="mt-1 text-sm text-white/90">{c.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedStudios />
      <CategoryCards />
      <HowItWorks />
      <Guarantee />
      <BecomeHost />
      <Faq />
    </>
  );
}
