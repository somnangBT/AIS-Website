import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ContactDock from "@/components/ContactDock";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FeatureCards />
        <About />
        <Programs />
        <Schedule />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ContactDock />
    </>
  );
}
