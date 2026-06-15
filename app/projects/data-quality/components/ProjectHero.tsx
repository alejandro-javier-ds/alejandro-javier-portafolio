"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionTemplate, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function ScrambleTitle({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let timeout: NodeJS.Timeout;

    const runScramble = () => {
      let iteration = 0;
      clearInterval(interval);
      
      interval = setInterval(() => {
        setDisplayText(
          text.split("")
            .map((letter, index) => {
              if (index < iteration) return text[index];
              return letters[Math.floor(Math.random() * letters.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          timeout = setTimeout(runScramble, 3000);
        }
        iteration += 1 / 3; 
      }, 30);
    };

    timeout = setTimeout(runScramble, 200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [text]);

  return <>{displayText}</>;
}

function BitShiftWord({ original, binary }: { original: string, binary: string }) {
  const [text, setText] = useState(original);

  useEffect(() => {
    let timeout1: NodeJS.Timeout;
    let timeout2: NodeJS.Timeout;

    const triggerShift = () => {
      const nextDelay = Math.random() * 1500 + 800; 
      timeout1 = setTimeout(() => {
        setText(binary);
        timeout2 = setTimeout(() => {
          setText(original);
          triggerShift();
        }, 150); 
      }, nextDelay);
    };

    triggerShift();

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [original, binary]);

  return <span className="inline-block min-w-[80px]">{text}</span>;
}

export default function ProjectHero() {
  const heroRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section 
      id="inicio" 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[65vh] flex flex-col justify-center overflow-hidden z-10 pt-32 pb-20 px-8 md:px-16 scroll-mt-20 group"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] transition-opacity duration-500" />
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(99,102,241,0.08), transparent 80%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent transition-colors duration-500" />
      </div>

      <motion.div 
        initial="hidden" 
        animate="visible" 
        variants={fadeUp} 
        className="z-20 max-w-5xl mx-auto w-full relative"
      >
        <Link 
          href="/#portafolio" 
          className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors mb-10 group/link relative z-50 bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20"
        >
          <ArrowLeft size={14} className="transform group-hover/link:-translate-x-1 transition-transform" />
          Abortar Misión
        </Link>
        
        <div className="mb-4">
          <p className="text-xs text-indigo-600/80 dark:text-indigo-400/80 font-mono tracking-[0.3em] uppercase mb-2">
            [ ID: PRJ-01 ]
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground transition-colors font-mono uppercase">
            <ScrambleTitle text="The Sentinel" />
          </h1>
        </div>
        
        <p className="text-sm md:text-base text-indigo-600 dark:text-indigo-400 font-bold tracking-widest uppercase mb-8 transition-colors flex items-center gap-3 font-mono">
          <span className="w-8 h-[1px] bg-indigo-600 dark:bg-indigo-400" />
          DATA INTEGRITY ENGINE | <BitShiftWord original="PYTHON" binary="01010000" /> + <BitShiftWord original="T-SQL" binary="01010100" />
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            className="inline-block w-2 h-4 bg-indigo-600 dark:bg-indigo-400 ml-1 align-middle"
          />
        </p>
        
        <p className="text-base md:text-lg text-foreground/80 font-light max-w-3xl leading-relaxed transition-colors text-justify border-l-2 border-indigo-500/30 pl-6">
          Sistema de auditoría automatizada diseñado para garantizar la fiabilidad del dato en entornos de producción. Identifica y aísla registros huérfanos y violaciones de integridad antes de que contaminen la capa de visualización en Power BI.
        </p>
      </motion.div>
    </section>
  );
}