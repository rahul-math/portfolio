"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckSquare } from "lucide-react";
import Card from "@/components/UI/Card";

interface Internship {
  role: string;
  company: string;
  duration: string;
  highlights: string[];
  color: "blue" | "purple" | "default";
}

export default function Experience() {
  const experiences: Internship[] = [
    {
      role: "AI Intern",
      company: "Airowire Networks Pvt. Ltd.",
      duration: "November 2025 – May 2026",
      highlights: [
        "Built AI-assisted systems using semantic search and embeddings.",
        "Developed automation pipelines with APIs and web scraping.",
        "Worked with Pandas, BeautifulSoup, Requests, SQLite, and JSON.",
        "Applied networking concepts including TCP/IP and firewall security.",
        "Used Git and GitHub for collaborative development.",
      ],
      color: "blue",
    },
    {
      role: "Front-End Developer Intern",
      company: "Uzence Design Studio",
      duration: "September 2025 – October 2025",
      highlights: [
        "Developed reusable React and TypeScript components.",
        "Implemented smooth UI animations using CSS and motion libraries.",
        "Optimized performance and user experience across diverse layouts.",
      ],
      color: "purple",
    },
    {
      role: "AI Intern",
      company: "Mirai School of Technology",
      duration: "July 2025 – August 2025",
      highlights: [
        "Built AI workflow automations using n8n, Zapier, and Lovable.",
        "Integrated APIs, webhooks, and AI agents into production.",
        "Developed automated business workflows that reduce developer cycles.",
      ],
      color: "default",
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative overflow-hidden z-10">
      {/* Background shadow glow */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Professional Experience
          </motion.h2>
          <p className="text-text-secondary max-w-xl text-center text-sm md:text-base mb-6">
            Internships where I applied artificial intelligence, automated workflows, and modern web development to design production solutions.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
          />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Center Track Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 transform md:-translate-x-1/2" />
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-accent-blue via-accent-purple to-transparent transform md:-translate-x-1/2 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ height: "100%" }}
          />

          {/* Experience Cards */}
          <div className="space-y-16">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row relative items-stretch ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full bg-bg-dark border-[3px] border-accent-blue transform -translate-x-[7px] md:-translate-x-2 z-20 group">
                    <span className="absolute inset-0 rounded-full bg-accent-blue animate-ping opacity-20" />
                  </div>

                  {/* Empty space for layout matching on desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Element (Left/Right alternating) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", damping: 20 }}
                    >
                      <Card glowColor={exp.color} className="relative">
                        {/* Role Header */}
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                          <div>
                            <h3 className="text-lg md:text-xl font-bold font-display text-white mb-1 flex items-center gap-2">
                              <Briefcase size={16} className="text-accent-blue" />
                              {exp.role}
                            </h3>
                            <p className="text-sm font-medium text-accent-purple">
                              {exp.company}
                            </p>
                          </div>
                          
                          {/* Duration Tag */}
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-text-secondary">
                            <Calendar size={12} />
                            <span>{exp.duration}</span>
                          </div>
                        </div>

                        {/* List of Highlights */}
                        <ul className="space-y-2 mt-4">
                          {exp.highlights.map((highlight, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-text-secondary leading-relaxed">
                              <CheckSquare size={14} className="text-accent-blue mt-0.5 shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
