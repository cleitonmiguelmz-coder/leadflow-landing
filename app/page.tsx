import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Trusted from "@/sections/Trusted";
import Features from "@/sections/Features";
import HowItWorks from "@/sections/HowItWorks";
import Showcase from "@/sections/Showcase";
import About from "@/sections/About";
import Badges from "@/sections/Badges";
import SocialProof from "@/sections/SocialProof";
import CTA from "@/sections/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Trusted />
      <Features />
      <HowItWorks />
      <Showcase />
      <About />
      <Badges />
      <SocialProof />
      <CTA />
      <Footer />
    </main>
  );
}