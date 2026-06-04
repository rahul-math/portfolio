"use client";

import React from "react";
import { motion } from "framer-motion";
import Card from "@/components/UI/Card";
import { GraduationCap, Award, Brain, Rocket, Sparkles } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 px-6 md:px-12 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-xs text-accent-blue mb-4"
          >
            <Sparkles size={12} />
            <span>Curriculum Vitae</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
          />
        </div>

        {/* Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Bio block (8 Cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-8">
            <Card className="h-full flex flex-col justify-between" glowColor="blue">
              <div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-6 flex items-center gap-3">
                  <Brain size={22} className="text-accent-blue" />
                  Engineering Intelligent Software
                </h3>
                <div className="space-y-4 text-text-secondary text-sm md:text-base leading-relaxed">
                  <p>
                    I am <strong className="text-white font-semibold">Rahul S Math</strong>, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at BLDEA&apos;s V. P. Dr. PG Halakatti College of Engineering & Technology.
                  </p>
                  <p>
                    My passion lies in building AI-powered products that bridge the gap between research and real-world applications. I have hands-on experience developing intelligent systems using Large Language Models, semantic search, computer vision, workflow automation, and modern full-stack technologies.
                  </p>
                  <p>
                    Through internships and projects, I have worked on AI-driven applications involving networking, automation pipelines, object detection systems, and LLM evaluation frameworks. I enjoy solving challenging engineering problems and continuously exploring emerging AI technologies.
                  </p>
                </div>
              </div>

              {/* Vision Highlight */}
              <div className="mt-8 p-4 rounded-xl bg-accent-blue/5 border border-accent-blue/15 flex items-start gap-4">
                <Rocket className="text-accent-blue mt-1 shrink-0" size={18} />
                <p className="text-xs md:text-sm text-blue-300 font-medium">
                  I am passionate about transforming ambitious AI ideas into practical systems that automate workflows, enhance human capabilities, and make sophisticated technology feel effortless.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Academic Info & Quick Details (4 Cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col gap-6">
            {/* Education Card */}
            <Card glowColor="purple">
              <GraduationCap size={28} className="text-accent-purple mb-4 animate-float-medium" />
              <h4 className="text-base font-bold font-display text-white mb-3">Education</h4>
              
              <div className="space-y-4">
                {/* B.E. */}
                <div>
                  <p className="text-sm font-semibold text-white">
                    B.E. in Computer Science Engineering (AI & ML)
                  </p>
                  <p className="text-xs text-text-secondary">
                    BLDEA&apos;s College of Engineering & Technology
                  </p>
                  <p className="text-xs text-accent-purple font-semibold mt-1">
                    2022 – 2026
                  </p>
                </div>
                
                <div className="h-[1px] bg-white/5" />
                
                {/* PUC */}
                <div>
                  <p className="text-sm font-semibold text-white">
                    PUC (PCMB) – 92.16%
                  </p>
                  <p className="text-xs text-text-secondary">
                    Excellent PU Science College, Vijayapura
                  </p>
                  <p className="text-xs text-accent-purple font-semibold mt-1">
                    2020 – 2022
                  </p>
                </div>
                
                <div className="h-[1px] bg-white/5" />
                
                {/* 10th */}
                <div>
                  <p className="text-sm font-semibold text-white">
                    10th Grade – 88.96%
                  </p>
                  <p className="text-xs text-text-secondary">
                    Seva Academy, Vijayapura
                  </p>
                  <p className="text-xs text-accent-purple font-semibold mt-1">
                    2019 – 2020
                  </p>
                </div>
              </div>
            </Card>

            {/* Quick Metrics */}
            <Card glowColor="default">
              <Award size={28} className="text-accent-blue mb-4 animate-float-slow" />
              <h4 className="text-base font-bold font-display text-white mb-3">Key Focus Areas</h4>
              <ul className="text-xs text-text-secondary space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                  Retrieval-Augmented Generation (RAG)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
                  Real-time Assistive Vision System (YOLO)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                  Multi-Agent Business Workflows
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
                  LLM Evaluation & Quantitative Benchmarks
                </li>
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
