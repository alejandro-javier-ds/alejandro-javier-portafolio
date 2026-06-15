"use client";
// 1. IMPORTAMOS 'Variants' PARA MATAR EL ERROR DE TYPESCRIPT
import { motion, useMotionValue, useMotionTemplate, useSpring, Variants } from "framer-motion";
import { Database, Brain, Network, Code, Globe } from "lucide-react";

// --- 2. DATA BENTO BOX ---
const SKILL_GROUPS = [
  {
    category: "Análisis & Programación",
    icon: Brain,
    items: ["Python", "Pandas", "NumPy", "SQL"],
    colSpan: "col-span-1 md:col-span-1 lg:col-span-1"
  },
  {
    category: "Bases de Datos & BI",
    icon: Database,
    items: ["SQL Server", "MongoDB", "Excel", "Power BI"],
    colSpan: "col-span-1 md:col-span-1 lg:col-span-1"
  },
  {
    category: "Herramientas & DevOps",
    icon: Network,
    items: ["Git", "GitHub", "VS Code", "Docker"],
    colSpan: "col-span-1 md:col-span-2 lg:col-span-1" 
  },
  {
    category: "Desarrollo Complementario",
    icon: Code,
    items: ["JavaScript", "React", "Node.js", "HTML", "CSS", "Tailwind"],
    colSpan: "col-span-1 md:col-span-1 lg:col-span-2" // <-- Tarjeta ancha
  },
  {
    category: "Idiomas",
    icon: Globe,
    items: ["Español (Nativo)", "Inglés (A2)"],
    colSpan: "col-span-1 md:col-span-1 lg:col-span-1"
  }
];

// TEXTURA DE TITANIO (Súper ligera)
const NOISE_PATTERN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;

// --- 3. SUBCOMPONENTE DE TARJETA (OPTIMIZADO CERO LAG) ---
function SkillCard({ group }: { group: typeof SKILL_GROUPS[0] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Físicas del Holograma (Parallax)
  const iconX = useSpring(0, { stiffness: 150, damping: 15 });
  const iconY = useSpring(0, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);

    const xOffset = (clientX - left - width / 2) / 15;
    const yOffset = (clientY - top - height / 2) / 15;
    iconX.set(xOffset);
    iconY.set(yOffset);
  };

  const handleMouseLeave = () => {
    iconX.set(0);
    iconY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // CORRECCIÓN VITAL: transition-colors estricto en lugar de transition-all
      className={`relative h-full overflow-hidden bg-card-theme border border-border-theme rounded-[2rem] p-8 group shadow-fellow transition-colors duration-500 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 ${group.colSpan}`}
    >
      {/* CAPA DE RUIDO (Titanium) */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none mix-blend-overlay z-0 transition-opacity duration-500"
        style={{ backgroundImage: NOISE_PATTERN }}
      />

      {/* LINTERNA MÁGICA */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(79, 70, 229, 0.12), transparent 80%)`,
        }}
      />

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center gap-4 mb-8">
          {/* ÍCONO CON PARALLAX */}
          <motion.div 
            style={{ x: iconX, y: iconY }}
            className="p-3 bg-indigo-600/10 dark:bg-indigo-400/10 rounded-2xl border border-indigo-600/10 dark:border-indigo-400/10 shadow-[0_0_15px_rgba(99,102,241,0.1)] group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-colors duration-500"
          >
            <group.icon size={26} className="text-indigo-700 dark:text-indigo-400 transition-colors duration-500" />
          </motion.div>
          <h4 className="text-sm font-bold text-foreground uppercase tracking-wider transition-colors duration-500">{group.category}</h4>
        </div>
        
        {/* PÍLDORAS MAGNÉTICAS */}
        <div className="flex flex-wrap gap-2.5 mt-auto">
          {group.items.map((item, i) => (
            <span 
              key={i} 
              className="px-4 py-2 bg-background/50 border border-border-theme rounded-full text-xs font-medium text-foreground/80 cursor-default hover:-translate-y-1 hover:bg-indigo-600/10 hover:text-indigo-700 dark:hover:text-indigo-400 hover:border-indigo-600/30 hover:shadow-[0_4px_10px_rgba(99,102,241,0.1)] transition-all duration-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 4. COMPONENTE PRINCIPAL ---
export default function Skills() {
  // TIPADO ESTRICTO DE ANIMACIONES (Mata el error rojo)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="habilidades" className="pt-20 pb-40 px-8 md:px-16 max-w-7xl mx-auto relative z-20 flex flex-col items-center">
      
      {/* TÍTULO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-10%" }}
        transition={{ duration: 0.6 }}
        className="w-full text-center mb-16"
      >
        <h2 className="text-sm md:text-lg tracking-[0.3em] uppercase transition-colors duration-500 text-indigo-700 dark:text-indigo-400 font-bold">
          Habilidades Técnicas
        </h2>
      </motion.div>

      {/* GRILLA CASCADA */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-15%" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl"
      >
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div key={idx} variants={itemVariants} className={group.colSpan}>
            <SkillCard group={group} />
          </motion.div>
        ))}
      </motion.div>
      
    </section>
  );
}