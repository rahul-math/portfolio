"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Eye, Code2, Database, Workflow, Terminal, Wrench } from "lucide-react";

interface SkillItem {
  name: string;
  category: string;
}

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  ai: Brain,
  cv: Eye,
  web: Code2,
  db: Database,
  workflow: Workflow,
  lang: Terminal,
  tools: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [itemsPerRow, setItemsPerRow] = useState(10);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1200) {
        setItemsPerRow(10);
      } else if (window.innerWidth >= 1024) {
        setItemsPerRow(8);
      } else if (window.innerWidth >= 768) {
        setItemsPerRow(6);
      } else if (window.innerWidth >= 640) {
        setItemsPerRow(4);
      } else {
        setItemsPerRow(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const categories = [
    { id: "all", label: "All Skills", Icon: Terminal },
    { id: "ai", label: "AI & ML", Icon: Brain },
    { id: "cv", label: "Computer Vision", Icon: Eye },
    { id: "web", label: "Full Stack", Icon: Code2 },
    { id: "db", label: "Databases", Icon: Database },
    { id: "workflow", label: "Workflows & Automation", Icon: Workflow },
    { id: "lang", label: "Languages", Icon: Terminal },
    { id: "tools", label: "Tools & Cloud", Icon: Wrench },
  ];

  const skills: SkillItem[] = [
    { name: "PyTorch", category: "ai" },
    { name: "TensorFlow", category: "ai" },
    { name: "Scikit-learn", category: "ai" },
    { name: "Deep Learning", category: "ai" },
    { name: "Prompt Engineering", category: "ai" },
    { name: "RAG", category: "ai" },
    { name: "LangChain", category: "ai" },
    { name: "Embeddings", category: "ai" },
    { name: "Model Fine-Tuning", category: "ai" },
    { name: "OpenCV", category: "cv" },
    { name: "YOLO", category: "cv" },
    { name: "Object Detection", category: "cv" },
    { name: "Image Processing", category: "cv" },
    { name: "Next.js", category: "web" },
    { name: "React.js", category: "web" },
    { name: "TypeScript", category: "web" },
    { name: "JavaScript", category: "web" },
    { name: "Node.js", category: "web" },
    { name: "FastAPI", category: "web" },
    { name: "REST APIs", category: "web" },
    { name: "JWT", category: "web" },
    { name: "MongoDB", category: "db" },
    { name: "Supabase", category: "db" },
    { name: "SQLite", category: "db" },
    { name: "SQL", category: "db" },
    { name: "n8n", category: "workflow" },
    { name: "Zapier", category: "workflow" },
    { name: "AI Agents", category: "workflow" },
    { name: "Webhooks", category: "workflow" },
    { name: "API Integrations", category: "workflow" },
    { name: "Lovable", category: "workflow" },
    { name: "Python", category: "lang" },
    { name: "Java", category: "lang" },
    { name: "C", category: "lang" },
    { name: "Git", category: "tools" },
    { name: "GitHub", category: "tools" },
    { name: "IBM Cloud", category: "tools" },
    { name: "Google AI Studio", category: "tools" },
    { name: "VS Code", category: "tools" },
    { name: "Cursor", category: "tools" },
    { name: "PyCharm", category: "tools" },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? skills.filter((skill) => skill.name !== "IBM Cloud" && skill.name !== "PyCharm")
      : skills.filter((skill) => skill.category === activeCategory);

  // Group items into horizontal rows
  const rows: SkillItem[][] = [];
  for (let i = 0; i < filteredSkills.length; i += itemsPerRow) {
    rows.push(filteredSkills.slice(i, i + itemsPerRow));
  }

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative overflow-hidden z-10 bg-black/10">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-accent-purple/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Technical Expertise
          </motion.h2>
          <p className="text-text-secondary max-w-xl text-center text-sm md:text-base mb-6">
            A comprehensive overview of my technical stack, structured as a modern hexagonal beehive grid.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((cat) => {
            const IconComponent = cat.Icon;
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 border-accent-blue text-white shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                    : "border-white/5 bg-white/5 text-text-secondary hover:text-white hover:border-white/10"
                }`}
              >
                <IconComponent size={14} className={isSelected ? "text-accent-blue" : "text-text-secondary"} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Honeycomb Beehive Row-based Grid */}
        <div 
          className="beehive-grid pb-16 min-h-[450px]" 
          style={{ "--grid-cols": 2 * itemsPerRow + 1 } as React.CSSProperties}
        >
          <AnimatePresence mode="popLayout">
            {rows.flatMap((rowItems, rowIdx) => 
              rowItems.map((skill, itemIdx) => {
                const Icon = categoryIcons[skill.category] || Terminal;
                const animations = ["animate-float-slow", "animate-float-medium", "animate-float-fast"];
                const animClass = animations[(rowIdx + itemIdx) % animations.length];
                const animDelay = `${((rowIdx * 0.7 + itemIdx * 0.5) % 3).toFixed(1)}s`;
                
                const gridRow = rowIdx + 1;
                const gridColumnStart = rowIdx % 2 === 0 
                  ? 2 * itemIdx + 1 
                  : 2 * itemIdx + 2;
                const gridColumnEnd = gridColumnStart + 2;

                return (
                  <motion.div
                    key={`${skill.name}-${skill.category}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.35, delay: (rowIdx + itemIdx) * 0.02 }}
                    className={`shrink-0 ${animClass}`}
                    style={{ 
                      animationDelay: animDelay,
                      gridRow,
                      gridColumn: `${gridColumnStart} / ${gridColumnEnd}`
                    }}
                  >
                    <div className="relative w-24 h-20 sm:w-28 sm:h-24 p-[1px] select-none group clip-hex transition-transform duration-300 hover:scale-105">
                      {/* Outer border shape */}
                      <div className="absolute inset-0 hex-border clip-hex group-hover:bg-gradient-to-br group-hover:from-accent-blue group-hover:to-accent-purple transition-all duration-300" />
                      
                      {/* Inner cell body */}
                      <div className="absolute inset-[1.5px] hex-cell clip-hex flex flex-col items-center justify-center p-3 text-center bg-black/60">
                        <div className="p-1 rounded-lg bg-white/5 border border-white/5 text-accent-blue group-hover:text-accent-purple transition-colors mb-1 shrink-0">
                          <Icon size={14} />
                        </div>
                        <span className="text-[9px] sm:text-xs font-semibold text-white/90 group-hover:text-white transition-colors leading-tight font-sans break-words max-w-[90%]">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
