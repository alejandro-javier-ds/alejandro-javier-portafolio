"use client";

import ProjectNav from "./components/ProjectNav"; 
import ProjectHero from "./components/ProjectHero";
import ProjectChallenge from "./components/ProjectChallenge";
import ProjectTech from "./components/ProjectTech";
import ProjectDetails from "./components/ProjectDetails";
import ProjectEvidence from "./components/ProjectEvidence";
import ProjectROI from "./components/ProjectROI";
import ProjectFooter from "./components/ProjectFooter";

// TEXTURA GLOBAL
const NOISE_PATTERN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;

export default function ProjectPage() {
  return (
    <main className="bg-background text-foreground selection:bg-indigo-500 selection:text-white font-sans min-h-screen relative transition-colors duration-500 overflow-x-hidden">
      
      {/* 1. ATMÓSFERA TÉCNICA */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-background to-background transition-colors duration-500" />
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.02] dark:opacity-[0.03] mix-blend-overlay" 
        style={{ backgroundImage: NOISE_PATTERN }} 
      />

      {/* 2. HUD NAVEGACIÓN */}
      <ProjectNav />

      {/* 3. ORQUESTACIÓN NARRATIVA DEL DOSSIER */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <ProjectHero /> 
        
        {/* El flujo lógico: Problema -> Herramientas -> Solución -> Pruebas -> Resultados */}
        <ProjectChallenge />
        <ProjectTech />
        <ProjectDetails />
        <ProjectEvidence />
        <ProjectROI />
      </div>

      {/* 4. CIERRE MAGNÉTICO */}
      <ProjectFooter />
      
    </main>
  );
}