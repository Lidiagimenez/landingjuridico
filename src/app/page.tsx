import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PracticeAreas from "@/components/PracticeAreas";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f3ec] text-[#1b1d22]">
      <Navbar />
      <Hero />
      <PracticeAreas />
      <WhyChooseUs />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </main>
  );
}
