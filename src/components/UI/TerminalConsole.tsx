"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, ChevronRight, CornerDownLeft, Sparkles } from "lucide-react";

interface LogLine {
  type: "input" | "system" | "error" | "success";
  text: string;
}

export default function TerminalConsole() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [logs, setLogs] = useState<LogLine[]>([
    { type: "system", text: "Welcome to RSM-OS [Version 1.0.4]" },
    { type: "system", text: "Type 'help' to see list of available commands or 'secret' for an easter egg." },
    { type: "system", text: " " },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [showMatrix, setShowMatrix] = useState(false);

  const logsEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Command History Navigation
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Hotkey listener Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Matrix Rain Easter Egg Effect
  useEffect(() => {
    if (!showMatrix) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*+-/<>[]";
    const fontSize = 12;
    const columns = width / fontSize;

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#10B981"; // Emerald green
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 600;
      height = canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [showMatrix]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    const parts = trimmed.split(" ");
    const command = parts[0].toLowerCase();

    // Save to history
    const newHistory = [trimmed, ...history.filter((h) => h !== trimmed)].slice(0, 50);
    setHistory(newHistory);
    setHistoryIdx(-1);

    // Output command echoed back
    const commandLogs = [...logs, { type: "input" as const, text: `guest@rahul-math.ai:~$ ${trimmed}` }];

    switch (command) {
      case "help":
        setLogs([
          ...commandLogs,
          { type: "success", text: "RSM Shell Help Menu" },
          { type: "system", text: "----------------------------" },
          { type: "system", text: "about       Print biographic vision statement" },
          { type: "system", text: "skills      List key full-stack and AI skills" },
          { type: "system", text: "projects    Show list of featured project repositories" },
          { type: "system", text: "contact     Display links and email details" },
          { type: "system", text: "social      Show GitHub & LinkedIn links" },
          { type: "system", text: "theme       Toggle light/dark modes" },
          { type: "system", text: "clear       Clear log history" },
          { type: "system", text: "secret      Trigger Matrix rain visual grid" },
          { type: "system", text: "close       Exit RSM Shell interface" },
          { type: "system", text: " " },
        ]);
        break;
      case "about":
        setLogs([
          ...commandLogs,
          { type: "system", text: "Rahul S Math -- Computer Science student specializing in AI & ML." },
          { type: "system", text: "Vision: Transforming ambitious AI ideas into practical systems that automate workflows, enhance human capabilities, and make sophisticated technology feel effortless." },
          { type: "system", text: " " },
        ]);
        break;
      case "skills":
        setLogs([
          ...commandLogs,
          { type: "success", text: "Full Stack & AI Skill Stack" },
          { type: "system", text: "* AI & ML: PyTorch, TensorFlow, Scikit-learn, LangChain, RAG" },
          { type: "system", text: "* Computer Vision: OpenCV, YOLO, Hand Landmark Tracking" },
          { type: "system", text: "* Full Stack: Next.js, React.js, TypeScript, Node.js, FastAPI, REST" },
          { type: "system", text: "* Databases: MongoDB, Supabase, SQLite, SQL" },
          { type: "system", text: "* Workflows: n8n, Zapier, Lovable, Webhooks, API integration" },
          { type: "system", text: " " },
        ]);
        break;
      case "projects":
        setLogs([
          ...commandLogs,
          { type: "success", text: "Featured Projects Repositories" },
          { type: "system", text: "* AI-Powered Interview Simulator: React | Supabase | Gemini API" },
          { type: "system", text: "* PRAGNADRISHTI Vision System: OpenCV | YOLO (Visually Impaired Assistant)" },
          { type: "system", text: "* LLM Evaluation Benchmark: Prompts quantitative metric optimizing harness" },
          { type: "system", text: "* Lost & Found Reunion: Multi-modal Faiss semantic search system" },
          { type: "system", text: "* AI Travel Planner: lovables.ai form routing to n8n triggers" },
          { type: "system", text: "* Virtual Mouse: Touchless hand landmark movement pointer controller" },
          { type: "system", text: " " },
        ]);
        break;
      case "contact":
        setLogs([
          ...commandLogs,
          { type: "system", text: "Email: rahulmath098@gmail.com" },
          { type: "system", text: "Location: Vijayapura, Karnataka, India" },
          { type: "system", text: " " },
        ]);
        break;
      case "social":
        setLogs([
          ...commandLogs,
          { type: "system", text: "GitHub:   https://github.com/rahul-math" },
          { type: "system", text: "LinkedIn: https://linkedin.com/in/rahul-s-math" },
          { type: "system", text: " " },
        ]);
        break;
      case "theme":
        const isCurrentlyLight = document.documentElement.classList.contains("light-theme");
        if (isCurrentlyLight) {
          document.documentElement.classList.remove("light-theme");
          document.documentElement.style.setProperty("--background", "#0A0A0A");
          document.documentElement.style.setProperty("--foreground", "#FFFFFF");
          setLogs([...commandLogs, { type: "success", text: "Switched theme to Dark Mode." }]);
        } else {
          document.documentElement.classList.add("light-theme");
          document.documentElement.style.setProperty("--background", "#F4F4F5");
          document.documentElement.style.setProperty("--foreground", "#09090B");
          setLogs([...commandLogs, { type: "success", text: "Switched theme to Light Mode." }]);
        }
        break;
      case "clear":
        setLogs([]);
        break;
      case "secret":
        setShowMatrix(true);
        break;
      case "close":
        setIsOpen(false);
        break;
      default:
        setLogs([
          ...commandLogs,
          { type: "error", text: `Command not found: '${command}'. Type 'help' for support.` },
        ]);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
      setInputVal("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < history.length) {
          setHistoryIdx(nextIdx);
          setInputVal(history[nextIdx]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx >= 0) {
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInputVal("");
      }
    }
  };

  return (
    <>
      {/* Floating launcher action button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-20 z-50 flex items-center justify-center w-12 h-12 rounded-full border border-emerald-500/20 bg-black/60 backdrop-blur-md text-emerald-400 shadow-xl hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer group"
        title="Open Developer Shell (Ctrl+K)"
      >
        <Terminal size={18} className="group-hover:rotate-12 transition-transform duration-300" />
      </button>

      {/* Terminal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            {/* Background Closer */}
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            {/* Terminal Console Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl h-[450px] rounded-xl border border-emerald-500/20 bg-black/90 shadow-[0_20px_50px_rgba(16,185,129,0.15)] flex flex-col overflow-hidden font-mono text-emerald-400 crt-screen"
            >
              {/* Header / Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0A0A0A] border-b border-emerald-500/10 shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/70 border border-rose-600/30 cursor-pointer" onClick={() => setIsOpen(false)} />
                  <span className="w-3 h-3 rounded-full bg-amber-500/70 border border-amber-600/30" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/70 border border-emerald-600/30" />
                  <span className="text-xs text-emerald-500/70 font-mono ml-3 flex items-center gap-1.5"><Sparkles size={11} /> guest@rahul-math.ai</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-emerald-500/60 hover:text-emerald-400 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Console Body Area */}
              <div className="flex-1 p-5 overflow-y-auto space-y-2 select-text relative">
                {showMatrix ? (
                  // Matrix overlay
                  <div 
                    className="absolute inset-0 bg-black z-30 flex items-center justify-center cursor-pointer"
                    onClick={() => setShowMatrix(false)}
                  >
                    <canvas ref={canvasRef} className="absolute inset-0" />
                    <span className="relative z-40 bg-black/60 px-3 py-1.5 border border-emerald-500/30 rounded text-xs animate-pulse text-emerald-400 select-none">
                      Press anywhere to exit matrix rain
                    </span>
                  </div>
                ) : null}

                {logs.map((log, idx) => (
                  <div 
                    key={idx} 
                    className={`text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                      log.type === "input" 
                        ? "text-white font-medium" 
                        : log.type === "error" 
                        ? "text-rose-400" 
                        : log.type === "success" 
                        ? "text-cyan-400 font-bold" 
                        : "text-emerald-400/90"
                    }`}
                  >
                    {log.text}
                  </div>
                ))}
                <div ref={logsEndRef} />
              </div>

              {/* Input Prompt Box */}
              <div className="flex items-center gap-2 px-5 py-3 bg-[#0A0A0A] border-t border-emerald-500/10 shrink-0">
                <ChevronRight size={16} className="text-emerald-500/60 shrink-0" />
                <span className="text-xs md:text-sm text-emerald-500/80 shrink-0 select-none">
                  guest@rahul-math.ai:~$
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  className="flex-1 bg-transparent text-xs md:text-sm text-white focus:outline-none focus:ring-0 placeholder-emerald-500/20 border-none font-mono py-0.5 px-0"
                  placeholder="Type commands..."
                  autoComplete="off"
                  spellCheck="false"
                />
                <span className="text-[10px] text-emerald-500/40 select-none flex items-center gap-1 hidden sm:flex">
                  press
                  <kbd className="px-1 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/20">enter</kbd>
                  <CornerDownLeft size={10} />
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
