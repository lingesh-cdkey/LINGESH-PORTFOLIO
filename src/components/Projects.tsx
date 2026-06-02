import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="projects" className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          number="04" 
          category="PROJECTS" 
          title="Featured Projects" 
          subtitle="A selection of practical projects in full stack development, analytics, and workflow automation."
        />

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {DATA.projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVars}
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.98 }}
              className="bg-surface border border-border rounded-3xl overflow-hidden group hover:bg-text/5 active:ring-2 active:ring-brand transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden bg-text/5 relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                />
                <div className="absolute top-4 left-4">
                   <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[8px] font-bold text-white/40 uppercase tracking-widest leading-none light:bg-white/60 light:border-black/10 light:text-black/40">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-text mb-1 tracking-tight">{project.title}</h3>
                <p className="text-brand text-[10px] font-bold uppercase tracking-widest mb-4 opacity-70">{project.subtitle}</p>
                
                <ul className="space-y-2 mb-6 flex-grow">
                  {project.points?.slice(0, 3).map(point => (
                    <li key={point} className="flex items-start gap-2 text-xs text-text/40 leading-relaxed">
                      <span className="text-brand/50 mt-1">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-text/5 border border-border rounded text-[7px] font-bold text-text/20 uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                   <div className="flex gap-3">
                     <button className="text-text/20 hover:text-brand transition-colors"><ExternalLink size={14} /></button>
                     <button className="text-text/20 hover:text-text transition-colors"><Github size={14} /></button>
                   </div>
                   <button className="text-[9px] font-bold text-text/10 uppercase tracking-widest hover:text-text transition-colors">
                     Case Study
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
