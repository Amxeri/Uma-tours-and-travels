import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Destinations from "../components/Destinations";
import FeaturedPackages from "../components/FeaturedPackages";
import WhyChooseUs from "../components/WhyChooseUs";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <FeaturedPackages />
      <WhyChooseUs />
    </>
  );
}