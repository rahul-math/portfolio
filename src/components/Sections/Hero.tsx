"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, Workflow, Code, Bot } from "lucide-react";
import Image from "next/image";

const roles = [
  "AI Engineer",
  "Full-Stack AI Developer",
  "AI Automation Enthusiast",
];

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      if (isDeleting) {
        setTypedText(fullText.substring(0, typedText.length - 1));
        setTypingSpeed(40);
      } else {
        setTypedText(fullText.substring(0, typedText.length + 1));
        setTypingSpeed(80);
      }

      if (!isDeleting && typedText === fullText) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);



  const floatingIcons = [
    { Icon: Brain, color: "text-emerald-400 border-emerald-500/20 shadow-emerald-500/10", top: "10%", left: "-8%", delay: 0 },
    { Icon: Bot, color: "text-cyan-400 border-cyan-500/20 shadow-cyan-500/10", top: "15%", right: "-8%", delay: 1.5 },
    { Icon: Workflow, color: "text-teal-400 border-teal-500/20 shadow-teal-500/10", bottom: "20%", left: "-10%", delay: 2.2 },
    { Icon: Code, color: "text-green-400 border-green-500/20 shadow-green-500/10", bottom: "15%", right: "-6%", delay: 0.8 },
  ];



  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center pt-28 pb-16 px-6 md:px-12 overflow-hidden z-10"
    >
      {/* Background radial spotlight shadows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-r from-accent-blue/5 to-accent-purple/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Main Grid Wrapper */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column - Text Details */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          


          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold font-display tracking-tight text-white mb-6 leading-tight max-w-2xl"
          >
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">Intelligent Systems</span> That Solve Real-World Problems
          </motion.h1>

          {/* Dynamic Typing Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-8 mb-6 flex items-center text-lg md:text-2xl text-accent-blue font-mono justify-center lg:justify-start"
          >
            <span>I am an&nbsp;</span>
            <span className="text-white border-r-2 border-accent-blue pr-1 animate-pulse">
              {typedText}
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm md:text-lg text-text-secondary max-w-xl mb-10 leading-relaxed font-sans"
          >
            I develop AI-powered applications that combine machine learning, semantic search, automation workflows, and scalable software engineering to create impactful solutions.
          </motion.p>

        </div>

        {/* Right Column - Premium Portrait Card */}
        <div className="lg:col-span-5 flex justify-center items-center relative w-full mt-8 lg:mt-0">
          {/* Floating Icons positioned relative to the portrait card */}
          {floatingIcons.map(({ Icon, color, top, left, right, bottom, delay }, idx) => (
            <motion.div
              key={idx}
              className={`absolute hidden sm:flex p-3 rounded-xl border bg-surface-dark/60 backdrop-blur-md shadow-lg z-20 ${color}`}
              style={{ top, left, right, bottom }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                duration: 5,
                delay: delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Icon size={18} />
            </motion.div>
          ))}

          {/* Glassmorphic Frame holding the portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", damping: 20 }}
            className="w-full max-w-[340px] md:max-w-[380px] aspect-[4/5] rounded-[32px] p-[1.5px] bg-gradient-to-br from-white/10 via-white/5 to-accent-blue/20 overflow-hidden relative shadow-[0_30px_70px_rgba(0,0,0,0.8)] group hover:shadow-[0_30px_80px_rgba(59,130,246,0.15)] transition-all duration-500"
          >
            <div className="w-full h-full rounded-[30.5px] overflow-hidden bg-surface-dark/90 relative">
              <Image
                src="/profile.jpg"
                alt="Rahul S Math"
                width={400}
                height={500}
                priority
                className="w-full h-full object-cover object-center scale-102 group-hover:scale-105 transition-transform duration-700"
              />
              {/* Bottom Glass Overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-bg-dark via-bg-dark/70 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[10px] text-accent-blue font-bold tracking-widest uppercase">
                  AI Engineer
                </span>
                <h3 className="text-xl font-bold text-white font-display mt-0.5 tracking-tight">
                  Rahul S Math
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

      </div>


    </section>
  );
}
