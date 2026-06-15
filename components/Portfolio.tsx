"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// --- 1. DATA (Mantenemos tu lista) ---
const PROJECTS = [
  { 
    id: "01", 
    name: "The Sentinel", 
    slug: "the-sentinel", 
    role: "Python | SQL Server", 
    desc: "Validador automático de integridad para detectar inconsistencias en tablas relacionales.", 
    img: "https://images.unsplash.com/photo-1551288049-bbdac8626ad1?q=80&w=800" 
  },
  { 
    id: "02", 
    name: "Predictor IA", 
    slug: "predictor-ventas", 
    role: "Python | ML", 
    desc: "Sistema de predicción de demanda entrenado con datos históricos para optimizar decisiones.", 
    img: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=800" 
  },
  { 
    id: "03", 
    name: "Vision Scanner", 
    slug: "reconocedor-visual", 
    role: "Computer Vision", 
    desc: "Detección y clasificación de objetos en tiempo real empleando algoritmos de deep learning.", 
    img: "https://images.unsplash.com/photo-1527430815722-0935bb0f9d86?q=80&w=800" 
  },
  { 
    id: "04", 
    name: "Analista NLP", 
    slug: "analista-sentimientos", 
    role: "AI Language", 
    desc: "Procesamiento de lenguaje natural avanzado para el análisis de sentimientos en grandes datasets.", 
    img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800" 
  },
  { 
    id: "05", 
    name: "RPA Automator", 
    slug: "bot-rpa", 
    role: "Web Scraping | SQL", 
    desc: "Automatización integral de extracción y carga de datos desde fuentes web a bases de datos relacionales.", 
    img: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=800" 
  },
  { 
    id: "06", 
    name: "Simulador Fin", 
    slug: "simulador-financiero", 
    role: "Data Analysis", 
    desc: "Plataforma de visualización y proyección de indicadores financieros mediante analítica de datos.", 
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" 
  }
];

const NOISE_PATTERN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;

// --- 2. SUBCOMPONENTE DE TARJETA (3D TILT + OPTIMIZACIÓN) ---
function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Coordenadas del mouse para Spotlight y Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Física de resorte para suavizar el Tilt
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Mapeo de posición a rotación 3D (Máximo 10 grados de inclinación)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Normalizamos valores entre -0.5 y 0.5
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Coordenadas absolutas para la Linterna Mágica
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);

  const handleSpotlight = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  return (
    <Link href={`/proyectos/${project.slug}`} className="block perspective-1000">
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => { handleMouseMove(e); handleSpotlight(e); }}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex flex-col bg-card-theme p-5 rounded-[2.5rem] border border-border-theme transition-colors duration-500 shadow-fellow cursor-pointer h-full group hover:border-indigo-600/40"
      >
        {/* TEXTURA TITANIO Y LINTERNA */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay z-0" style={{ backgroundImage: NOISE_PATTERN }} />
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: useMotionTemplate`radial-gradient(400px circle at ${spotlightX}px ${spotlightY}px, rgba(99,102,241,0.15), transparent 80%)` }}
        />

        {/* NÚMERO GIGANTE FANTASMA (Estilo Editorial) */}
        <span className="absolute -bottom-4 -right-2 text-9xl font-bold text-foreground/[0.03] dark:text-foreground/[0.05] pointer-events-none select-none transition-colors duration-500 group-hover:text-indigo-600/10 uppercase italic">
          {project.id}
        </span>

        {/* CONTENEDOR DE IMAGEN + LÁSER ESCÁNER */}
        <div className="w-full aspect-video bg-background/50 overflow-hidden relative mb-6 rounded-[1.8rem] z-10">
          <Image 
            src={project.img} 
            alt={project.name} 
            fill 
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out" 
          />
          {/* LÁSER DE ESCANEO IA */}
          <motion.div 
            initial={{ top: "-10%" }}
            animate={{ top: "110%" }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-[2px] bg-indigo-500 shadow-[0_0_15px_#6366f1] z-20 opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* TEXTOS (Sin cursivas, estilo sólido) */}
        <div className="px-2 pb-2 relative z-10 flex flex-col flex-grow" style={{ transform: "translateZ(30px)" }}>
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-2xl font-bold text-foreground transition-colors duration-500">{project.name}</h4>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              {project.id}
            </span>
          </div>
          
          <p className="text-[10px] text-indigo-600 dark:text-indigo-400 tracking-[0.3em] uppercase mb-4 font-bold transition-colors duration-500">
            {project.role}
          </p>
          
          <p className="text-sm text-foreground/70 leading-relaxed mb-6 font-light transition-colors duration-500 flex-grow">
            {project.desc}
          </p>

          {/* BOTÓN MAGNÉTICO CON FLECHA REACCIONARIA */}
          <div className="w-11 h-11 rounded-full bg-background border border-border-theme flex items-center justify-center group-hover:bg-indigo-600 dark:group-hover:bg-indigo-400 group-hover:text-white dark:group-hover:text-black transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-500" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

// --- 3. COMPONENTE PRINCIPAL ---
export default function Portfolio() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="portafolio" className="pt-20 pb-40 px-8 md:px-16 max-w-7xl mx-auto relative z-20">
      
      {/* CABECERA EDITORIAL */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="text-center mb-24 w-full"
      >
        <h2 className="text-sm md:text-lg tracking-[0.4em] uppercase transition-colors duration-500 text-indigo-700 dark:text-indigo-400 font-bold mb-4">
          Exploración de Datos
        </h2>
        <h3 className="text-4xl md:text-6xl font-light text-foreground tracking-tight transition-colors duration-500">
          Proyectos <span className="font-bold text-indigo-600 dark:text-indigo-400 italic">Destacados</span>
        </h3>
      </motion.div>

      {/* GRILLA CON ENTRADA EN CASCADA */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-10%" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full"
      >
        {PROJECTS.map((project) => (
          <motion.div key={project.id} variants={itemVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}