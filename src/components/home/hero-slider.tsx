"use client";

import Link from "next/link";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SLIDES = [
  {
    image: "/hero/hero-1.jpg",
    kicker: "Photo studios",
    title: "Find the light for your next shoot",
    text: "Cyclorama walls, daylight rooms and full lighting kits, priced per hour with no surprises.",
    gradient: "from-[#7a2e1d] to-[#2a1510]",
  },
  {
    image: "/hero/hero-2.jpg",
    kicker: "Music suites and podcast rooms",
    title: "Record in rooms built for sound",
    text: "Treated, quiet spaces for vocals, bands and podcasts. Check capacity and amenities before you book.",
    gradient: "from-[#3b2a22] to-[#14110f]",
  },
  {
    image: "/hero/hero-3.jpg",
    kicker: "Film stages and workshops",
    title: "Turn your empty space into income",
    text: "Own a creative room? List it on StudioSpace and let local creators book the hours you are not using.",
    gradient: "from-[#8a4b2a] to-[#1c1410]",
  },
];

export function HeroSlider() {
  return (
    <section aria-label="Featured highlights" className="relative">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        speed={900}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation
        pagination={{ clickable: true }}
        className="h-[560px] md:h-[640px]"
      >
        {SLIDES.map((s) => (
          <SwiperSlide key={s.title}>
            <div
              className={`relative flex h-full items-center bg-gradient-to-br ${s.gradient}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt=""
                className="absolute inset-0 size-full object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10"
                aria-hidden
              />
              <div className="container-page relative z-10">
                <div className="max-w-2xl text-white">
                  <p className="mb-3 inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest backdrop-blur">
                    {s.kicker}
                  </p>
                  <h2 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
                    {s.text}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild size="lg">
                      <Link href="/studios">
                        Explore Studios <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="border-white/60 bg-transparent text-white hover:bg-white hover:text-black"
                    >
                      <Link href="/add-studio">Host Your Space</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
