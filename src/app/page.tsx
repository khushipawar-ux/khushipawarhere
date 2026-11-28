"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { ClosingBanner } from "@/components/sections/ClosingBanner";
import { Contact } from "@/components/sections/Contact";
import { ResumeModal } from "@/components/ResumeModal";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <Navbar onResumeOpen={() => setResumeOpen(true)} />
      <main>
        <Hero onResumeOpen={() => setResumeOpen(true)} />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Education />
        <ClosingBanner />
        <Contact />
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
