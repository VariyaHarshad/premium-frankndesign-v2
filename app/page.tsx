import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import Clients from "@/components/sections/Clients";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import ProcessIntro from "@/components/sections/ProcessIntro";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/animations/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <About />
        <WhyUs />
        <Clients />
        <Services />
        <Projects />
        <ProcessIntro />
        <CTA />
      </main>
      <Footer />
    </>
  );
}