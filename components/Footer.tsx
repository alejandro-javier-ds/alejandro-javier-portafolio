"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

// --- 1. SUBCOMPONENTE: ICONO MAGNÉTICO (Física de Atracción) ---
function MagneticIcon({ href, children }: { href: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Físicas de resorte para un movimiento "pegajoso" y suave
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    // El icono se mueve un 40% hacia el cursor
    x.set((e.clientX - centerX) * 0.4);
    y.set((e.clientY - centerY) * 0.4);
  };

  const handleMouseLeave = () => {
    x.set(0); y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="p-5 rounded-full border border-border-theme bg-card-theme text-foreground hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-500 shadow-fellow group"
    >
      <div className="group-hover:scale-110 transition-transform duration-300">
        {children}
      </div>
    </motion.a>
  );
}

// --- 2. COMPONENTE PRINCIPAL ---
export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Tracking de scroll para el efecto "Llenado" del título gigante
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const textOpacity = useTransform(scrollYProgress, [0.8, 1], [0.03, 0.08]);
  const textScale = useTransform(scrollYProgress, [0.8, 1], [0.9, 1]);

  const handleGlobalMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <footer 
      id="contacto" 
      ref={containerRef}
      onMouseMove={handleGlobalMouseMove}
      className="py-24 border-t border-border-theme bg-background transition-colors duration-500 relative z-10 overflow-hidden"
    >
      {/* AURORA DE FONDO: Resplandor de energía que sigue al mouse */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 dark:group-hover:opacity-100 transition-opacity duration-1000 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(99,102,241,0.05), transparent 80%)`,
        }}
      />

      {/* TÍTULO GIGANTE MINIMALISTA (Efecto Líquido/Variable) */}
      <motion.div 
        style={{ opacity: textOpacity, scale: textScale }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
          <h2 className="text-[12vw] font-black tracking-tighter uppercase leading-none text-foreground italic">
            Conectemos
          </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto px-8 flex flex-col items-center relative z-10">
        
        {/* STATUS INDICATOR: El pulso de "Life" */}
        <div className="flex items-center gap-3 mb-10 group cursor-default">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-600 dark:bg-indigo-400"></span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-foreground/60 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            Disponible para Proyectos
          </span>
        </div>

        <h3 className="text-4xl md:text-5xl font-extralight text-foreground mb-16 tracking-tight text-center">
          ¿Listo para <span className="font-bold italic">escalar</span> tus datos?
        </h3>
        
        {/* ICONOS MAGNÉTICOS */}
        <div className="flex gap-6 md:gap-10 mb-20">
          <MagneticIcon href="https://github.com/alejandro-javier-ds">
            <Github size={28} />
          </MagneticIcon>
          <MagneticIcon href="https://www.linkedin.com/in/alejandro-javier-martinez-flores/">
            <Linkedin size={28} />
          </MagneticIcon>
          <MagneticIcon href="mailto:alejandro.floreos@gmail.com">
            <Mail size={28} />
          </MagneticIcon>
        </div>
        
        {/* FOOTER BOTTOM: Línea Láser Final */}
        <div className="w-full flex flex-col items-center gap-8">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-border-theme to-transparent relative">
            <motion.div 
              animate={{ left: ["-10%", "110%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 w-20 h-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
            />
          </div>

          <div className="flex flex-col md:flex-row justify-between w-full items-center gap-4">
            <p className="text-foreground/30 text-[9px] tracking-widest uppercase">
              © 2026 — Alejandro Martinez
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}