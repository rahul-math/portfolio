"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Sparkles, Terminal, ShieldAlert, Cpu, Workflow } from "lucide-react";
import Card from "@/components/UI/Card";

interface Project {
  title: string;
  category: "ai" | "cv" | "fullstack";
  description: string;
  tech: string[];
  features: string[];
  github: string;
  color: string;
  mockup: React.ReactNode;
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "ai" | "cv" | "fullstack">("all");

  const categories: { id: "all" | "ai" | "cv" | "fullstack"; label: string }[] = [
    { id: "all", label: "All Projects" },
    { id: "ai", label: "AI & LLMs" },
    { id: "cv", label: "Computer Vision" },
    { id: "fullstack", label: "Full Stack & Automation" },
  ];

  const projectsList: Project[] = [
    {
      title: "AI-Powered Interview Simulator",
      category: "fullstack",
      description: "An intelligent interview preparation platform that dynamically generates role-specific interview questions using Gemini API and provides real-time feedback.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "JWT", "Gemini API"],
      features: [
        "Dynamic question generation",
        "User authentication",
        "Real-time evaluation",
        "Personalized feedback",
      ],
      github: "https://github.com/rahul-math/Ai-Interview-simulator",
      color: "from-blue-500 to-cyan-500",
      mockup: (
        <div className="w-full h-full bg-slate-950 border-b border-white/5 p-4 flex flex-col justify-between font-mono relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.15),transparent_60%)]" />
          <div className="flex items-center justify-between text-[10px] text-text-secondary border-b border-white/5 pb-2 mb-2 relative z-10">
            <span className="flex items-center gap-1.5"><Terminal size={10} /> interview_simulator.py</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="text-[11px] text-blue-400 leading-normal space-y-2 relative z-10">
            <p className="text-text-secondary">&gt; initializing gemini-1.5-pro...</p>
            <p className="text-white font-medium">&gt; Question: &quot;How do you optimize embedding lookup performance in a RAG pipeline?&quot;</p>
            <p className="text-purple-400">&gt; Evaluating candidate transcript...</p>
            <p className="text-emerald-400">&gt; Score: 89/100 | Feedback generated.</p>
          </div>
          <div className="mt-4 flex items-center justify-between text-[9px] bg-white/5 px-2 py-1.5 rounded border border-white/5 relative z-10">
            <span className="text-text-secondary">Token Usage: 1.2k</span>
            <span className="text-accent-blue font-bold">API ACTIVE</span>
          </div>
        </div>
      ),
    },
    {
      title: "PRAGNADRISHTI",
      category: "cv",
      description: "A real-time computer vision system designed to assist visually impaired users with navigation through obstacle detection, object recognition, and voice-guided feedback.",
      tech: ["YOLO", "OpenCV", "Python"],
      features: [
        "Object detection",
        "Distance estimation",
        "Voice interaction",
        "Real-time accessibility assistance",
      ],
      github: "https://github.com/rahul-math/PragnyaDrishti-AI-Powered-Assistive-Vision-for-the-Visually-Impaired",
      color: "from-purple-500 to-pink-500",
      mockup: (
        <div className="w-full h-full bg-slate-950 border-b border-white/5 p-4 flex flex-col justify-between font-mono relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_60%)]" />
          {/* Radar Scanner Line */}
          <div className="absolute left-0 right-0 top-0 h-[2px] bg-accent-purple/30 animate-pulse pointer-events-none" />
          <div className="flex items-center justify-between text-[10px] text-text-secondary border-b border-white/5 pb-2 mb-2 relative z-10">
            <span className="flex items-center gap-1.5"><Cpu size={10} /> vision.py</span>
            <span className="w-2.5 h-2.5 rounded-full bg-accent-purple animate-ping" />
          </div>
          
          {/* Object Detection Box Visualization */}
          <div className="relative border border-dashed border-accent-purple/30 rounded p-2 flex flex-col items-center justify-center h-20 bg-white/[0.01]">
            <div className="absolute top-2 left-2 border-t-2 border-l-2 border-accent-purple w-3 h-3" />
            <div className="absolute top-2 right-2 border-t-2 border-r-2 border-accent-purple w-3 h-3" />
            <div className="absolute bottom-2 left-2 border-b-2 border-l-2 border-accent-purple w-3 h-3" />
            <div className="absolute bottom-2 right-2 border-b-2 border-r-2 border-accent-purple w-3 h-3" />
            <span className="text-[10px] text-accent-purple bg-accent-purple/10 px-1.5 py-0.5 rounded font-bold">OBSTACLE [98.5%]</span>
            <span className="text-[9px] text-text-secondary mt-1">Distance: 1.4m | Vector: [0.1, -0.4, 1.2]</span>
          </div>

          <div className="mt-2 text-[9px] text-text-secondary text-center">
            TTS Engine: &quot;Obstacle detected 1.4 meters ahead.&quot;
          </div>
        </div>
      ),
    },
    {
      title: "LLM Evaluation & Prompt Optimizer",
      category: "ai",
      description: "A benchmarking platform for evaluating LLM performance across multiple prompt engineering strategies using semantic and quantitative evaluation metrics.",
      tech: ["Python", "BERTScore", "ROUGE-L", "LLaMA", "Gemma"],
      features: [
        "Multi-model evaluation",
        "Prompt benchmarking",
        "Semantic scoring",
        "Response quality analysis",
      ],
      github: "https://github.com/rahul-math/LLM-Evaluation-And-Prompt-Optimization-System",
      color: "from-emerald-500 to-teal-500",
      mockup: (
        <div className="w-full h-full bg-slate-950 border-b border-white/5 p-4 flex flex-col justify-between font-mono relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15),transparent_60%)]" />
          <div className="flex items-center justify-between text-[10px] text-text-secondary border-b border-white/5 pb-2 mb-2 relative z-10">
            <span className="flex items-center gap-1.5"><ShieldAlert size={10} /> llm_evaluation.go</span>
            <span className="text-[9px] text-emerald-400 font-bold">READY</span>
          </div>
          
          <div className="text-[9px] space-y-1.5 text-text-secondary relative z-10">
            <div className="flex items-center justify-between border-b border-white/[0.03] pb-1">
              <span>BERTScore (Semantic)</span>
              <span className="text-white font-bold">0.892</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/[0.03] pb-1">
              <span>ROUGE-L (Overlap)</span>
              <span className="text-white font-bold">0.741</span>
            </div>
            <div className="flex items-center justify-between">
              <span>BLEU-4 (Literal)</span>
              <span className="text-white font-bold">0.612</span>
            </div>
          </div>

          <div className="mt-2 p-1.5 bg-emerald-500/10 rounded border border-emerald-500/20 text-[9px] text-center text-emerald-300 font-medium relative z-10">
            Optimization suggestions synthesized successfully.
          </div>
        </div>
      ),
    },
    {
      title: "Lost & Found Reunion",
      category: "ai",
      description: "A production-style multi-modal semantic search system for campus Lost & Found operations combining text understanding, image understanding, semantic similarity search, and local LLM reasoning.",
      tech: ["FastAPI", "Streamlit", "CLIP", "FAISS", "Ollama", "Python"],
      features: [
        "Multi-modal retrieval",
        "CLIP embedding spaces",
        "FAISS index routing",
        "Ollama-based explainability",
      ],
      github: "https://github.com/rahul-math/lost-and-found-reunion",
      color: "from-purple-500 to-indigo-500",
      mockup: (
        <div className="w-full h-full bg-slate-950 border-b border-white/5 p-4 flex flex-col justify-between font-mono relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_60%)]" />
          <div className="flex items-center justify-between text-[10px] text-text-secondary border-b border-white/5 pb-2 mb-2 relative z-10">
            <span className="flex items-center gap-1.5"><Terminal size={10} /> multimodal_search.py</span>
            <span className="text-[9px] text-accent-purple font-bold">CLIP ACTIVE</span>
          </div>
          
          <div className="text-[9px] space-y-1 text-text-secondary relative z-10">
            <p className="text-white font-medium">&gt; Query Fused: 0.65*Text + 0.35*Image</p>
            <div className="flex items-center justify-between">
              <span>FAISS Match Index</span>
              <span className="text-white font-bold">[Score: 0.912]</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Item: #215 (Black Electronics Bag)</span>
              <span className="text-emerald-400 font-bold">MATCH</span>
            </div>
          </div>

          <div className="mt-2 p-1 bg-white/5 rounded text-[8px] text-center text-text-secondary relative z-10 leading-normal">
            Ollama: &quot;A black backpack matches textual search and image pixel embeddings.&quot;
          </div>
        </div>
      ),
    },
    {
      title: "AI Travel Planner",
      category: "fullstack",
      description: "An AI-powered tool that generates personalized, day-by-day travel itineraries instantly based on user preferences. It connects Lovable.ai, ElevenLabs, n8n workflow automation, local LLMs, and Google Sheets to deliver HTML itineraries via email.",
      tech: ["Lovable", "ElevenLabs", "n8n", "OpenAI", "Google Sheets", "SMTP"],
      features: [
        "AI workflow automation (n8n)",
        "Custom Lovable.ai forms",
        "Interactive ElevenLabs voice input",
        "Dynamic HTML/PDF email routing",
      ],
      github: "https://github.com/rahul-math/Ai-travel-Planner",
      color: "from-blue-500 to-indigo-500",
      mockup: (
        <div className="w-full h-full bg-slate-950 border-b border-white/5 p-4 flex flex-col justify-between font-mono relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15),transparent_60%)]" />
          <div className="flex items-center justify-between text-[10px] text-text-secondary border-b border-white/5 pb-2 mb-2 relative z-10">
            <span className="flex items-center gap-1.5"><Workflow size={10} /> travel_planner_flow.json</span>
            <span className="text-[9px] text-emerald-400 font-bold">n8n ACTIVE</span>
          </div>
          
          <div className="flex items-center justify-between text-[9px] text-text-secondary py-1 relative z-10 px-2 bg-white/[0.02] border border-white/5 rounded">
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-accent-blue font-bold">Lovable</span>
              <span>Form In</span>
            </div>
            <span className="text-white/20">&rarr;</span>
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-accent-purple font-bold">n8n Workflow</span>
              <span>AI Agent</span>
            </div>
            <span className="text-white/20">&rarr;</span>
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-emerald-400 font-bold">Gmail Out</span>
              <span>Email Itin</span>
            </div>
          </div>

          <div className="mt-1 p-1 bg-white/5 rounded text-[8px] text-center text-text-secondary relative z-10 leading-normal">
            n8n: &quot;Synthesizing day-by-day travel plan for Paris...&quot;
          </div>
        </div>
      ),
    },
    {
      title: "Virtual Mouse",
      category: "cv",
      description: "A computer vision-based Virtual Mouse that allows users to control mouse movements and perform mouse actions using hand gestures captured through a webcam. This system leverages MediaPipe Hand Tracking, OpenCV, and PyAutoGUI.",
      tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI", "Pynput"],
      features: [
        "Cursor movement with index finger",
        "Left, right, and double click gestures",
        "Hand gesture screenshot capture",
        "Real-time landmark tracking & webcam capture",
      ],
      github: "https://github.com/rahul-math/virtual-mouse",
      color: "from-blue-500 to-cyan-500",
      mockup: (
        <div className="w-full h-full bg-slate-950 border-b border-white/5 p-4 flex flex-col justify-between font-mono relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.15),transparent_60%)]" />
          <div className="flex items-center justify-between text-[10px] text-text-secondary border-b border-white/5 pb-2 mb-2 relative z-10">
            <span className="flex items-center gap-1.5"><Cpu size={10} /> gesture_control.py</span>
            <span className="text-[9px] text-accent-blue font-bold">WEBCAM LIVE</span>
          </div>
          
          <div className="relative h-20 w-full flex items-center justify-center bg-white/[0.01] rounded border border-white/5 z-10 overflow-hidden">
            <div className="absolute w-2.5 h-2.5 rounded-full bg-accent-blue/60 top-8 left-16 animate-ping" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-accent-blue top-8 left-16" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-accent-purple top-12 left-14" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-accent-purple top-16 left-12" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-white/40 top-20 left-10" />
            
            <div className="absolute h-[1px] bg-accent-blue/30 w-8 top-10 left-13 rotate-[60deg]" />
            <div className="absolute h-[1px] bg-accent-purple/30 w-8 top-14 left-11 rotate-[60deg]" />
            <div className="absolute h-[1px] bg-white/20 w-8 top-18 left-9 rotate-[60deg]" />

            <span className="text-[8px] text-accent-blue absolute top-2 right-2 bg-accent-blue/10 px-1 rounded">INDEX_TIP (ID 8)</span>
            <span className="text-[9px] text-emerald-400 absolute bottom-2 left-2 font-bold">GESTURE: MOVE_CURSOR</span>
          </div>

          <div className="mt-1 text-[8px] text-text-secondary text-center">
            PyAutoGUI: Mouse position set to (1420, 840)
          </div>
        </div>
      ),
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projectsList
      : projectsList.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative overflow-hidden z-10 bg-black/5">
      {/* Background radial spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-xs text-accent-purple mb-4"
          >
            <Sparkles size={12} />
            <span>Showcase</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <p className="text-text-secondary max-w-xl text-center text-sm md:text-base mb-6">
            A curated list of core products I designed, engineered, and fine-tuned for automation, LLM scaling, and computer vision.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full border text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer ${
                filter === cat.id
                  ? "bg-white text-black border-white shadow-lg"
                  : "border-white/5 bg-white/5 text-text-secondary hover:text-white hover:border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="h-full flex flex-col"
              >
                <Card
                  glowColor={
                    project.category === "ai"
                      ? "purple"
                      : project.category === "cv"
                      ? "default"
                      : "blue"
                  }
                  className="flex flex-col p-0 overflow-hidden h-full border border-white/5 hover:border-white/10 group bg-surface-dark/20"
                >
                  {/* Thumbnail / Mockup Container */}
                  <div className="h-44 w-full border-b border-white/5 bg-black/40 overflow-hidden relative">
                    {project.mockup}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      {/* Project Title */}
                      <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-accent-blue transition-colors">
                        {project.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-xs md:text-sm text-text-secondary mb-4 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <div className="mb-4">
                        <span className="text-[10px] text-accent-blue font-bold uppercase tracking-wider block mb-1.5">
                          Key Features
                        </span>
                        <ul className="text-xs text-text-secondary space-y-1">
                          {project.features.slice(0, 3).map((feat, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-accent-purple shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technology Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/5 text-text-secondary hover:text-white hover:border-white/10 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Actions Links */}
                    <div className="flex items-center justify-center border-t border-white/5 pt-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 text-xs text-text-secondary hover:text-white font-medium transition-colors w-full"
                      >
                        <Github size={14} />
                        Code Base
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
