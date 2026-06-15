"use client";
import { motion } from "framer-motion";

export default function Hero() {
  const subtitleText = "Ciencia de Datos | Inteligencia Artificial | Python";
  const letters = Array.from(subtitleText);

  return (
    <section id="inicio" className="relative w-full h-screen flex flex-col md:flex-row items-center justify-between overflow-hidden z-10 px-6 md:px-16 max-w-[90rem] mx-auto">
      
      {/* --- LADO IZQUIERDO --- */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-start perspective-1000 z-20 mt-20 md:mt-0">
        
        <div className="flex flex-col gap-4 md:gap-2 mb-12">
          {/* NOMBRE */}
          <motion.div
            animate={{ rotateX: [0, 360] }}
            transition={{ 
              duration: 1, 
              ease: "easeInOut", 
              repeat: Infinity, 
              repeatDelay: 4 
            }}
            style={{ transformOrigin: "center" }}
          >
            <h1 className="text-[4rem] md:text-[6rem] lg:text-[7.5rem] font-black tracking-tighter text-[var(--foreground)] leading-[0.9]">
              ALEJANDRO
            </h1>
          </motion.div>

          <motion.div
            animate={{ rotateX: [0, 360] }}
            transition={{ 
              duration: 1, 
              ease: "easeInOut", 
              repeat: Infinity, 
              repeatDelay: 4,
              delay: 0.1
            }}
            style={{ transformOrigin: "center" }}
          >
            <h2 className="text-[2.5rem] md:text-[4rem] lg:text-[4.8rem] font-black tracking-tighter text-[var(--foreground)] leading-[0.9] whitespace-nowrap">
              MARTÍNEZ FLORES
            </h2>
          </motion.div>
        </div>

        <p className="text-xs md:text-sm tracking-[0.3em] uppercase font-bold flex flex-wrap text-indigo-600 dark:text-indigo-400">
          {letters.map((char, index) => (
            <motion.span
              key={index}
              animate={{
                y: [0, -14, 0], // Levantamiento físico de la ola
                scale: [1, 1.3, 1], // Expansión en el punto más alto
                filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"] 
              }}
              transition={{
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1], // Curva Bezier para una onda líquida
                repeat: Infinity,
                repeatDelay: 4.2,
                delay: 1.2 + (index * 0.035) 
              }}
              className="inline-block origin-bottom" 
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </p>
      </div>

      {/* --- LADO DERECHO --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="w-full md:w-1/2 h-[40vh] md:h-[80vh] flex items-center justify-center mt-12 md:mt-0 relative"
      >
        <div className="absolute inset-0 bg-[var(--primary)]/10 dark:bg-[var(--primary)]/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="w-full max-w-md aspect-[3/4] relative z-10">
          {/* Espacio limpio para tu fotografía personal */}
        </div>
      </motion.div>

    </section>
  );
}