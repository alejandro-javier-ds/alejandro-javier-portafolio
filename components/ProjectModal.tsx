import { motion } from "framer-motion";
import { X, Github } from "lucide-react";
import { ProjectData } from "../data/projects";
import Link from "next/link";

interface ProjectModalProps {
  project: ProjectData;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
      />

      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <motion.div
          layoutId={`card-${project.id}`}
          className="w-full max-w-4xl max-h-[90vh] bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden flex flex-col pointer-events-auto relative shadow-2xl shadow-emerald-900/20"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-white/10 text-white transition-colors backdrop-blur-md border border-white/10"
          >
            <X size={20} />
          </button>

          <motion.div 
            layoutId={`header-${project.id}`}
            className={`h-64 w-full bg-gradient-to-b ${project.gradient} relative flex items-center justify-center border-b border-white/5 shrink-0`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent mix-blend-overlay" />
          </motion.div>

          <div className="p-8 md:p-10 flex flex-col gap-8 overflow-y-auto">
            <div className="flex flex-col gap-4">
              <motion.div layoutId={`title-container-${project.id}`}>
                <motion.h2 layoutId={`title-${project.id}`} className="text-3xl md:text-4xl font-extrabold text-white">
                  {project.title}
                </motion.h2>
              </motion.div>
              
              <motion.div layoutId={`stack-${project.id}`} className="flex flex-wrap gap-2">
                {project.stack.map((tech: string) => (
                  <span key={tech} className="px-3 py-1 text-sm font-medium rounded-full bg-white/5 text-gray-300 border border-white/10">
                    {tech}
                  </span>
                ))}
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider">El Reto</h4>
                <p className="text-gray-300 leading-relaxed text-sm">{project.caseStudy.problem}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Detalle Técnico</h4>
                <p className="text-gray-300 leading-relaxed text-sm">{project.technicalExplanation}</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-4 mt-4 pt-8 border-t border-white/5"
            >
              <Link 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
              >
                <Github size={18} />
                Ver Código Fuente
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}