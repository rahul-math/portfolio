"use client";

import React from "react";
import { ArrowLeft, Printer, Mail, MapPin, Github, Linkedin, ExternalLink } from "lucide-react";
import Link from "next/link";
import Button from "@/components/UI/Button";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-12 px-6 md:px-12 print:bg-white print:text-black print:py-0 print:px-0">
      {/* Interactive Toolbar - Hidden when printing */}
      <div className="max-w-4xl mx-auto mb-8 flex items-center justify-between print:hidden">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors">
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        <Button
          variant="primary"
          size="sm"
          onClick={handlePrint}
          className="flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <Printer size={14} />
          Print / Save PDF
        </Button>
      </div>

      {/* Main Resume Sheet */}
      <div className="max-w-4xl mx-auto bg-surface-dark/20 border border-white/5 rounded-2xl p-8 md:p-12 shadow-2xl print:border-none print:bg-transparent print:p-0 print:shadow-none">
        
        {/* Header Block */}
        <div className="border-b border-white/10 pb-8 mb-8 print:border-black/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white print:text-black">
                Rahul S Math
              </h1>
              <p className="text-lg text-accent-blue font-semibold mt-1 print:text-blue-700">
                AI Engineer | Full-Stack Developer | AI Automation Enthusiast
              </p>
            </div>
            
            {/* Contact Grid */}
            <div className="text-sm text-text-secondary print:text-neutral-700 space-y-1.5 md:text-right font-sans">
              <div className="flex items-center md:justify-end gap-2">
                <Mail size={14} className="text-accent-blue print:text-blue-700" />
                <a href="mailto:rahulmath098@gmail.com" className="hover:underline">rahulmath098@gmail.com</a>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <MapPin size={14} className="text-accent-blue print:text-blue-700" />
                <span>Vijayapura, Karnataka, India</span>
              </div>
            </div>
          </div>

          {/* Social Profiles Row */}
          <div className="flex flex-wrap gap-4 mt-6 text-xs text-text-secondary print:text-neutral-700 border-t border-white/5 pt-4 print:border-black/5">
            <a href="https://github.com/rahul-math" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white print:hover:text-black">
              <Github size={12} />
              <span>github.com/rahul-math</span>
              <ExternalLink size={10} className="print:hidden" />
            </a>
            <a href="https://linkedin.com/in/rahul-s-math" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white print:hover:text-black">
              <Linkedin size={12} />
              <span>linkedin.com/in/rahul-s-math</span>
              <ExternalLink size={10} className="print:hidden" />
            </a>
          </div>
        </div>

        {/* Grid Body */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 print:grid-cols-3">
          
          {/* Main Column (2/3 width) */}
          <div className="md:col-span-2 print:col-span-2 space-y-8">
            
            {/* Biography Summary */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent-blue print:text-blue-700 mb-3 font-display">
                Profile Summary
              </h2>
              <p className="text-sm text-text-secondary print:text-neutral-700 leading-relaxed font-sans">
                Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. Passionate about building AI-powered products that bridge research and real-world application. Experienced in Large Language Models (LLM API integrations, fine-tuning, RAG frameworks), Computer Vision algorithms (YOLO, object recognition), and full-stack architecture with Python and JavaScript.
              </p>
            </section>

            {/* Internships Experience */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent-blue print:text-blue-700 mb-4 font-display">
                Work Experience
              </h2>
              <div className="space-y-6">
                
                {/* Internship 1 */}
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-white print:text-black">
                      AI Intern
                    </h3>
                    <span className="text-xs text-accent-purple print:text-purple-700 font-medium">
                      Nov 2025 – May 2026
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary print:text-neutral-600 italic">
                    Airowire Networks Pvt. Ltd.
                  </p>
                  <ul className="list-disc list-inside text-xs text-text-secondary print:text-neutral-700 mt-2 space-y-1 font-sans">
                    <li>Built AI-assisted search tools using semantic retrieval and vector embeddings.</li>
                    <li>Developed automated web-scraping and API integration pipelines with Requests/BeautifulSoup.</li>
                    <li>Managed project files and analytical records in SQLite, Pandas, and JSON.</li>
                    <li>Applied networking fundamentals including TCP/IP and firewall configurations.</li>
                  </ul>
                </div>

                {/* Internship 2 */}
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-white print:text-black">
                      Front-End Developer Intern
                    </h3>
                    <span className="text-xs text-accent-purple print:text-purple-700 font-medium">
                      Sept 2025 – Oct 2025
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary print:text-neutral-600 italic">
                    Uzence Design Studio
                  </p>
                  <ul className="list-disc list-inside text-xs text-text-secondary print:text-neutral-700 mt-2 space-y-1 font-sans">
                    <li>Developed reusable UI interfaces using React.js and TypeScript.</li>
                    <li>Created responsive CSS layouts with smooth timing animations.</li>
                    <li>Optimized performance and load times for user workflows.</li>
                  </ul>
                </div>

                {/* Internship 3 */}
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-white print:text-black">
                      AI Intern
                    </h3>
                    <span className="text-xs text-accent-purple print:text-purple-700 font-medium">
                      July 2025 – Aug 2025
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary print:text-neutral-600 italic">
                    Mirai School of Technology
                  </p>
                  <ul className="list-disc list-inside text-xs text-text-secondary print:text-neutral-700 mt-2 space-y-1 font-sans">
                    <li>Built cloud-based automation workflows using n8n and Zapier.</li>
                    <li>Integrated AI agents, webhooks, and REST endpoint integrations.</li>
                    <li>Constructed low-code application mockups utilizing Lovable.</li>
                  </ul>
                </div>

              </div>
            </section>

            {/* Core Projects */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent-blue print:text-blue-700 mb-4 font-display">
                Key Projects
              </h2>
              <div className="space-y-4">
                
                {/* Project 1 */}
                <div>
                  <h3 className="text-xs font-bold text-white print:text-black">
                    AI-Powered Interview Simulator
                  </h3>
                  <p className="text-[11px] text-text-secondary print:text-neutral-600 font-medium">
                    React | TypeScript | Tailwind CSS | Node.js | Supabase | Gemini API
                  </p>
                  <p className="text-xs text-text-secondary print:text-neutral-700 mt-1 font-sans">
                    An interview preparation portal generating dynamic role-specific questions and returning automated semantic grading.
                  </p>
                </div>

                {/* Project 2 */}
                <div>
                  <h3 className="text-xs font-bold text-white print:text-black">
                    PRAGNADRISHTI – Assistive Vision System
                  </h3>
                  <p className="text-[11px] text-text-secondary print:text-neutral-600 font-medium">
                    YOLO | OpenCV | Python
                  </p>
                  <p className="text-xs text-text-secondary print:text-neutral-700 mt-1 font-sans">
                    Real-time object detection and spatial distance mapping offering auditory warnings for visually impaired navigation.
                  </p>
                </div>

                {/* Project 3 */}
                <div>
                  <h3 className="text-xs font-bold text-white print:text-black">
                    LLM Evaluation & Prompt Optimization System
                  </h3>
                  <p className="text-[11px] text-text-secondary print:text-neutral-600 font-medium">
                    Python | BERTScore | ROUGE-L | LLaMA | Gemma
                  </p>
                  <p className="text-xs text-text-secondary print:text-neutral-700 mt-1 font-sans">
                    Benchmarking harness analyzing outputs across parameters using semantic similarity and quantitative match scores.
                  </p>
                </div>

                {/* Project 4 */}
                <div>
                  <h3 className="text-xs font-bold text-white print:text-black">
                    Lost & Found Reunion
                  </h3>
                  <p className="text-[11px] text-text-secondary print:text-neutral-600 font-medium">
                    FastAPI | Streamlit | CLIP | FAISS | Ollama | Python
                  </p>
                  <p className="text-xs text-text-secondary print:text-neutral-700 mt-1 font-sans">
                    A production-style multi-modal semantic search system combining text and image understanding, CLIP vector embeddings, and local LLM explanation generation.
                  </p>
                </div>

                {/* Project 5 */}
                <div>
                  <h3 className="text-xs font-bold text-white print:text-black">
                    AI Travel Planner
                  </h3>
                  <p className="text-[11px] text-text-secondary print:text-neutral-600 font-medium">
                    Lovable | ElevenLabs | n8n | OpenAI | Google Sheets | SMTP
                  </p>
                  <p className="text-xs text-text-secondary print:text-neutral-700 mt-1 font-sans">
                    An automated trip planning engine connecting interactive frontend elements with an n8n pipeline to compile and deliver structured HTML itineraries.
                  </p>
                </div>

                {/* Project 6 */}
                <div>
                  <h3 className="text-xs font-bold text-white print:text-black">
                    Virtual Mouse
                  </h3>
                  <p className="text-[11px] text-text-secondary print:text-neutral-600 font-medium">
                    Python | OpenCV | MediaPipe | PyAutoGUI | Pynput
                  </p>
                  <p className="text-xs text-text-secondary print:text-neutral-700 mt-1 font-sans">
                    A touchless gesture-controlled human-computer interaction system leveraging webcam feeds and hand landmark detection to map real-world movements.
                  </p>
                </div>

              </div>
            </section>

          </div>

          {/* Sidebar Column (1/3 width) */}
          <div className="space-y-8">
            
            {/* Education block */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent-blue print:text-blue-700 mb-3 font-display">
                Education
              </h2>
              <div className="space-y-4 text-xs text-text-secondary print:text-neutral-700 font-sans">
                {/* B.E. */}
                <div className="space-y-0.5">
                  <p className="font-bold text-white print:text-black">
                    Bachelor of Engineering
                  </p>
                  <p className="italic">
                    Computer Science (AI & ML)
                  </p>
                  <p>
                    BLDEA&apos;s Dr. Halakatti College of Engineering & Tech
                  </p>
                  <p className="text-accent-purple print:text-purple-700 font-semibold mt-0.5">
                    2022 – 2026
                  </p>
                </div>

                {/* PUC */}
                <div className="space-y-0.5">
                  <p className="font-bold text-white print:text-black">
                    PUC (PCMB) – 92.16%
                  </p>
                  <p>
                    Excellent PU Science College, Vijayapura
                  </p>
                  <p className="text-accent-purple print:text-purple-700 font-semibold mt-0.5">
                    2020 – 2022
                  </p>
                </div>

                {/* 10th */}
                <div className="space-y-0.5">
                  <p className="font-bold text-white print:text-black">
                    10th Grade – 88.96%
                  </p>
                  <p>
                    Seva Academy, Vijayapura
                  </p>
                  <p className="text-accent-purple print:text-purple-700 font-semibold mt-0.5">
                    2019 – 2020
                  </p>
                </div>
              </div>
            </section>

            {/* Skills checklist */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent-blue print:text-blue-700 mb-3 font-display">
                Skills Stack
              </h2>
              <div className="space-y-3 font-sans text-xs">
                
                <div>
                  <span className="font-bold text-white print:text-black block mb-1">AI & ML</span>
                  <p className="text-text-secondary print:text-neutral-700 leading-normal">
                    PyTorch, TensorFlow, Scikit-learn, Deep Learning, Prompt Engineering, RAG, LangChain, Embeddings, Fine-Tuning.
                  </p>
                </div>

                <div>
                  <span className="font-bold text-white print:text-black block mb-1">Computer Vision</span>
                  <p className="text-text-secondary print:text-neutral-700 leading-normal">
                    OpenCV, YOLO, Object Detection, Image Processing.
                  </p>
                </div>

                <div>
                  <span className="font-bold text-white print:text-black block mb-1">Full Stack</span>
                  <p className="text-text-secondary print:text-neutral-700 leading-normal">
                    React.js, TypeScript, JavaScript, Node.js, FastAPI, REST, JWT, Supabase, MongoDB, SQLite.
                  </p>
                </div>

                <div>
                  <span className="font-bold text-white print:text-black block mb-1">Automation</span>
                  <p className="text-text-secondary print:text-neutral-700 leading-normal">
                    n8n, Zapier, Webhooks, API Integrations, Lovable, Git.
                  </p>
                </div>

              </div>
            </section>

            {/* Certifications block */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-accent-blue print:text-blue-700 mb-3 font-display">
                Certifications
              </h2>
              <ul className="list-disc list-inside text-xs text-text-secondary print:text-neutral-700 space-y-2 font-sans">
                <li>NPTEL – Machine Learning (IIT Madras)</li>
                <li>Python and ML (Kaggle)</li>
                <li>AI & Cloud Internship (IBM & AICTE)</li>
                <li>Full Stack MasterClass (NoviTech R&D)</li>
                <li>Getting Started with AI (IBM SkillsBuild)</li>
                <li>Free Python Course (GeeksforGeeks)</li>
              </ul>
            </section>

          </div>

        </div>

      </div>
    </div>
  );
}
