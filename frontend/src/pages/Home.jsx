import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import Destinations from "../components/home/Destinations";
import FeaturedPackages from "../components/home/FeaturedPackages";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import ContactSection from "../components/home/ContactSection";
import Stats from "../components/home/Stats";
import Footer from "../components/layout/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <FeaturedPackages />
      <WhyChooseUs />
      <Stats />
      <Testimonials />
      <ContactSection />
      <Footer />
      
    </>
  );
}