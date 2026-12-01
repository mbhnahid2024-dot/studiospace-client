import { BecomeHost } from "@/components/home/become-host";
import { Categories } from "@/components/home/categories";
import { Faq } from "@/components/home/faq";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { Guarantee } from "@/components/home/guarantee";
import { HeroSlider } from "@/components/home/hero-slider";
import { HowItWorks } from "@/components/home/how-it-works";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedStudios />
      <Categories />
      <HowItWorks />
      <Guarantee />
      <BecomeHost />
      <Faq />
    </>
  );
}