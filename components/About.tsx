"use client";
import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Terminal } from "lucide-react";

export default function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left - width / 2) / 25;
    const y = (clientY - top - height / 2) / 25;
    setMousePosition({ x, y });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut", delay: 0.2 } 
    }
  };

  const textContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.6 } 
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="sobre-mi" className="pt-20 pb-40 px-8 md:px-16 max-w-7xl mx-auto relative z-10 flex flex-col items-center">
      
      {/* --- TÍTULO --- */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-10%" }}
        transition={{ duration: 0.6 }}
        className="text-sm md:text-lg tracking-[0.3em] uppercase text-indigo-700 dark:text-indigo-400 font-bold mb-16 text-center"
      >
        Resumen Profesional
      </motion.h2>

      {/* --- CÁPSULA  --- */}
      <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-15%" }} 
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
      className="bg-card-theme border border-border-theme rounded-[3rem] px-10 md:px-14 py-12 md:py-16 relative overflow-hidden shadow-fellow max-w-4xl w-full transition-colors duration-500"
      >        
        
        {/* --- ÍCONO INTERACTIVO --- */}
        <motion.div 
          animate={{ x: mousePosition.x, y: mousePosition.y }}
          transition={{ type: "spring", stiffness: 75, damping: 15 }}
          className="absolute -bottom-10 -right-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        >
          <Terminal size={250} className="text-indigo-600 dark:text-indigo-400 transform rotate-12" />
        </motion.div>

        {/* --- TEXTO JUSTIFICADO --- */}
        <motion.div 
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          /* --- MODIFICAR TAMAÑO DE FUENTE AQUÍ --- */
          className="text-[18px] md:text-[21.4px] font-light leading-relaxed text-foreground relative z-10 tracking-tight text-justify hyphens-auto"
        >
          <motion.p variants={itemVariants} className="mb-4">
            Egresado en <span className="text-indigo-700 dark:text-indigo-400 font-bold">Ingeniería de Ciencia de Datos e Inteligencia Artificial</span> de SENATI, mi enfoque trasciende la simple programación. 
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-4">
            Me especializo en el diseño de arquitecturas que transforman <span className="text-indigo-700 dark:text-indigo-400 font-bold">flujos masivos de datos en decisiones estratégicas</span>. 
          </motion.p>
          
          <motion.p variants={itemVariants}>
            Poseo una base sólida en automatización con <span className="font-semibold text-indigo-700 dark:text-indigo-400 underline underline-offset-8 decoration-indigo-600/20">Python y SQL</span>, he desarrollado sistemas que integran telemetría IoT y gestión de bases de datos relacionales y NoSQL, garantizando siempre la <span className="text-indigo-700 dark:text-indigo-400 font-semibold">escalabilidad y el monitoreo en tiempo real</span>.
          </motion.p>
        </motion.div>

      </motion.div>

    </section>
  );
}