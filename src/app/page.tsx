"use client";

import React from "react";
import Navbar from "@/components/Sections/Navbar";
import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import Skills from "@/components/Sections/Skills";
import Experience from "@/components/Sections/Experience";
import Projects from "@/components/Sections/Projects";
import Certifications from "@/components/Sections/Certifications";
import Contact from "@/components/Sections/Contact";
import NeuralNetwork from "@/components/Background/NeuralNetwork";
import CustomCursor from "@/components/UI/CustomCursor";
import BackToTop from "@/components/UI/BackToTop";
import TerminalConsole from "@/components/UI/TerminalConsole";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-accent-blue/30 selection:text-white">
      {/* Background Interactive Nodes */}
      <NeuralNetwork />
      
      {/* Spotlight Glow Underlay */}
      <CustomCursor />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Retro-Futuristic Terminal CLI Console */}
      <TerminalConsole />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/40 backdrop-blur-md py-12 px-6 md:px-12 text-center text-xs text-text-secondary">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:items-start gap-1">
            <p className="font-bold text-white font-display tracking-wider">RAHUL S MATH</p>
            <p className="text-text-secondary/60">AI Engineer &amp; Full-Stack AI Developer</p>
          </div>
          <div className="text-center sm:text-right text-[11px] space-y-1 text-text-secondary/50">
            <p>© {new Date().getFullYear()} Rahul S Math. All rights reserved.</p>
            <p>Built with Next.js 15, React 19, TypeScript &amp; Framer Motion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
