"use client";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-primary-theme selection:text-white">
      <ThemeSwitcher />
      <Hero />
      <About />
      <Education /> 
      <Experience />
      <Skills />
      <Portfolio />
      <Footer />
    </main>
  );
}