"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, CheckCircle2 } from "lucide-react";
import Card from "@/components/UI/Card";

interface Certification {
  title: string;
  issuer: string;
  verification?: string;
  color: "blue" | "purple" | "default";
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL – IIT Madras",
      color: "blue",
    },
    {
      title: "Python and Machine Learning",
      issuer: "Kaggle",
      color: "purple",
    },
    {
      title: "AI & Cloud Internship Credential",
      issuer: "IBM SkillsBuild, Edunet Foundation & AICTE",
      color: "default",
    },
    {
      title: "30-Day Full Stack MasterClass",
      issuer: "NoviTech R&D",
      color: "blue",
    },
    {
      title: "Getting Started with AI",
      issuer: "IBM SkillsBuild",
      color: "purple",
    },
    {
      title: "Free Python Course",
      issuer: "GeeksforGeeks",
      color: "default",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="certifications" className="py-24 px-6 md:px-12 relative overflow-hidden z-10">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-accent-blue/5 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Certifications &amp; Credentials
          </motion.h2>
          <p className="text-text-secondary max-w-xl text-center text-sm md:text-base mb-6">
            Industry recognized validations of my competencies in machine learning, database systems, AI development, and software architecture.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
          />
        </div>

        {/* Credentials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card
                glowColor={cert.color}
                className="h-full flex flex-col justify-between border border-white/5 hover:border-white/10 p-6 relative group bg-surface-dark/15"
              >
                {/* Header Icon + Verification Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-accent-blue group-hover:text-accent-purple transition-colors">
                    <Award size={20} className="animate-float-slow" />
                  </div>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <ShieldCheck size={10} />
                    VERIFIED
                  </span>
                </div>

                {/* Title and Issuer */}
                <div className="mb-4">
                  <h3 className="text-base md:text-lg font-bold font-display text-white mb-2 leading-snug group-hover:text-accent-blue transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs md:text-sm text-text-secondary">
                    {cert.issuer}
                  </p>
                </div>

                {/* Verification footer link */}
                <div className="flex items-center gap-1.5 text-[11px] text-accent-purple font-medium mt-auto border-t border-white/5 pt-3">
                  <CheckCircle2 size={12} className="text-accent-blue" />
                  <span>Credential Authorized</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
