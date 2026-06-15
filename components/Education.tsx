"use client";
import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { BrainCircuit } from "lucide-react";

export default function Education() {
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
    <section id="educacion" className="pt-20 pb-40 px-8 md:px-16 max-w-7xl mx-auto relative z-10 flex flex-col items-center">
      
      {/* --- TÍTULO --- */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-10%" }}
        transition={{ duration: 0.6 }}
        className="text-sm md:text-lg tracking-[0.3em] uppercase text-indigo-700 dark:text-indigo-400 font-bold mb-16 text-center"
      >
        Educación
      </motion.h2>

      {/* --- CÁPSULA PRINCIPAL --- */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-15%" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
        className="bg-card-theme border border-border-theme rounded-[3rem] px-10 md:px-14 py-12 md:py-16 relative overflow-hidden transition-colors duration-500 shadow-fellow max-w-4xl w-full text-center group hover:border-indigo-700/30 dark:hover:border-indigo-400/30"
      >
        
        {/* --- ÍCONO IA INTERACTIVO (Esquina Superior Izquierda) --- */}
        <motion.div 
          animate={{ x: mousePosition.x, y: mousePosition.y }}
          transition={{ type: "spring", stiffness: 75, damping: 15 }}
          className="absolute -top-10 -left-10 pointer-events-none"
        >
          <motion.div
            animate={{ opacity: [0.02, 0.06, 0.02] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <BrainCircuit size={250} className="text-indigo-600 dark:text-indigo-400 transform -rotate-12" />
          </motion.div>
        </motion.div>

        {/* --- TEXTO REVELADO EN CASCADA --- */}
        <motion.div 
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="relative z-10 flex flex-col items-center"
        >
          <motion.p variants={itemVariants} className="text-indigo-700 dark:text-indigo-400 font-bold text-lg mb-4  uppercase tracking-widest">
            Egresado 2025
          </motion.p>
          
          <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tighter uppercase">
            SENATI
          </motion.h3>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl font-light text-foreground/80 leading-relaxed">
            Ingeniería de Ciencia de Datos e Inteligencia Artificial
          </motion.p>
        </motion.div>

      </motion.div>
    </section>
  );
}