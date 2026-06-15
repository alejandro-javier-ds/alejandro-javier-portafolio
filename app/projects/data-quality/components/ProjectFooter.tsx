"use client";

import { motion, Variants } from "framer-motion";
import { Github, ArrowLeft, TerminalSquare } from "lucide-react";
import Link from "next/link";

export default function ProjectFooter() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };
  const scrollViewport = { once: true, amount: 0.1 };

  const githubUrl = "https://github.com/alejandro-javier-ds/Analisis-Integridad-SQL";

  return (
    <section id="repositorio" className="pb-32 pt-20 px-8 md:px-16 max-w-5xl mx-auto relative z-10 border-t border-border-theme transition-colors overflow-hidden">
      
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03] bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <motion.div initial="hidden" whileInView="visible" viewport={scrollViewport} variants={fadeUp} className="flex flex-col items-center text-center relative z-10">
        
        <div className="mb-6 flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20">
          <TerminalSquare size={20} className="text-indigo-500" />
        </div>

        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-widest text-foreground mb-4 transition-colors">
          Explora la Arquitectura
        </h2>
        
        <p className="text-sm md:text-base text-foreground/60 max-w-xl mx-auto mb-10 leading-relaxed text-balance font-light">
          Revisa el código fuente, la vectorización en Pandas y la documentación técnica completa del proyecto.
        </p>
        
        <div className="flex flex-col items-center gap-8">
          
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background dark:bg-white dark:text-black rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-all duration-300"
          >
            <div className="absolute -inset-1 bg-indigo-500 rounded-full blur opacity-0 group-hover:opacity-30 transition duration-500" />
            <Github size={18} className="relative z-10" />
            <span className="relative z-10">Ver Repositorio en GitHub</span>
          </a>

          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-foreground/40 hover:text-indigo-500 transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform duration-300" />
            Volver a todos los proyectos
          </Link>

        </div>
      </motion.div>
    </section>
  );
}