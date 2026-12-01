import { Categories } from "@/components/home/categories";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { HeroSlider } from "@/components/home/hero-slider";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedStudios />
      <Categories />
    </>
  );
}
