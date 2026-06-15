"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";

// --- DATA ---
const EXPERIENCE = [
  {
    company: "IDEASG S.A.C.",
    location: "Lima, Perú",
    role: "Desarrollador Frontend (Practicante)",
    period: "Agosto 2025 — Diciembre 2025",
    details: [
      "Desarrollé interfaz de asistencia al usuario en React.js para guiar procesos dentro de la plataforma.",
      "Implementé árbol de decisión para navegación y soporte al usuario."
    ],
    tech: ["React.js", "UX/UI", "Lógica de Decisión"]
  },
  {
    company: "SMART MACHINERY AUTOMATION REDES AND TECHNOLOGY S.A.C.",
    location: "Lima, Perú",
    role: "Practicante de Ingeniería de Datos & IoT",
    period: "Agosto 2024 — Agosto 2025",
    details: [
      "Implementé scripts en Python para ingesta y procesamiento de telemetría IoT (monitoreo en tiempo real).",
      "Apoyé la implementación de un sistema BMS para gestión inteligente de edificios."
    ],
    tech: ["Python", "IoT", "Data Ingestion", "BMS"]
  },
  {
    company: "BEST SYTEL S.A.C.",
    location: "Lima, Perú",
    role: "Desarrollador Full Stack Junior (Practicante)",
    period: "Febrero 2024 — Agosto 2024",
    details: [
      "Construí backend con Node.js y MongoDB para registro y consulta de datos operativos.",
      "Estandaricé despliegue con Docker para pruebas y puesta en marcha."
    ],
    tech: ["Node.js", "MongoDB", "Docker", "Backend"]
  }
];

// --- RESALTADO  DE VERBOS ---
const formatActionWord = (text: string) => {
  const firstSpaceIndex = text.indexOf(" ");
  if (firstSpaceIndex === -1) return text;
  
  const firstWord = text.substring(0, firstSpaceIndex);
  const rest = text.substring(firstSpaceIndex);
  
  return (
    <>
      <span className="font-semibold text-indigo-600 dark:text-indigo-400">{firstWord}</span>
      {rest}
    </>
  );
};

// --- SUBCOMPONENTE DE TARJETA ---
function ExperienceCardContent({ exp }: { exp: typeof EXPERIENCE[0] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-15%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      className="w-full bg-card-theme border border-border-theme rounded-[2rem] relative overflow-hidden transition-colors duration-500 shadow-fellow group hover:border-indigo-600/30"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(79, 70, 229, 0.15), transparent 80%)`,
        }}
      />

      <div className="relative z-10 px-8 py-8">
        <div className="flex flex-col xl:flex-row justify-between items-start gap-2 mb-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground transition-colors">{exp.company}</h3>
            <p className="text-indigo-700 dark:text-indigo-400 font-medium transition-colors mt-1">{exp.role}</p>
          </div>
          <div className="text-left xl:text-right mt-2 xl:mt-0">
            <p className="text-foreground/70 text-sm font-medium transition-colors">{exp.period}</p>
            <p className="text-foreground/50 text-xs uppercase tracking-[0.2em] mt-1 transition-colors">{exp.location}</p>
          </div>
        </div>
        
        <ul className="flex flex-col gap-3 mb-8">
          {exp.details.map((detail, idx) => (
            <li key={idx} className="flex gap-3 text-foreground/80 leading-relaxed text-sm md:text-base transition-colors">
              <span className="mt-2.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 transition-colors" />
              <span>{formatActionWord(detail)}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {exp.tech.map((tech, idx) => (
            <span key={idx} className="px-3 py-1 text-xs font-semibold bg-indigo-600/10 text-indigo-700 dark:text-indigo-400 border border-indigo-600/20 rounded-full transition-colors hover:bg-indigo-600/20">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// --- COMPONENTE PRINCIPAL ---
export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experiencia" className="pt-20 pb-40 px-6 md:px-16 max-w-7xl mx-auto relative z-10 flex flex-col items-center">
      
      {/* --- TÍTULO --- */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-10%" }}
        transition={{ duration: 0.6 }}
        className="text-sm md:text-lg tracking-[0.3em] uppercase text-indigo-700 dark:text-indigo-400 font-bold mb-16 text-center"
      >
        Experiencia Profesional
      </motion.h2>

      <div ref={containerRef} className="relative w-full">
        
        <div 
          className="absolute top-0 bottom-0 w-2 bg-border-theme left-[30px] md:left-1/2 md:-translate-x-1/2 transition-colors duration-500 rounded-full"
        />

        <motion.div 
          className="absolute top-0 bottom-0 w-2 bg-indigo-600 dark:bg-indigo-400 left-[30px] md:left-1/2 md:-translate-x-1/2 rounded-full origin-top z-10 shadow-[0_0_15px_rgba(99,102,241,0.6)]"
          style={{ scaleY }}
        />
        
        <div className="relative z-20 w-full">
          {EXPERIENCE.map((exp, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={i} className="relative flex w-full justify-end md:justify-between items-center mb-16">
                
                <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-6 h-6 rounded-full bg-background border-[3px] border-border-theme">
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1, boxShadow: "0 0 15px rgba(99,102,241,0.8)" }}
                    viewport={{ once: false, margin: "0px 0px -50% 0px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full h-full bg-indigo-600 dark:bg-indigo-400 rounded-full"
                  />
                </div>

                {/* ESPACIO IZQUIERDO */}
                <div className="hidden md:block md:w-[45%]">
                  {!isEven && <ExperienceCardContent exp={exp} />}
                </div>

                {/* ESPACIO DERECHO */}
                <div className="w-[calc(100%-70px)] md:w-[45%]">
                  {isEven && <ExperienceCardContent exp={exp} />}
                </div>
                
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}