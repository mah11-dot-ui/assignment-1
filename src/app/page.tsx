import Image from "next/image";
import HeroSection from "./HeroSection/HeroSection";
import MyProjects from "./MyProjects/MyProjects";
import Reviews from "./Reviews/Reviews";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <MyProjects />
      <Reviews />
    </div>
  );
}
