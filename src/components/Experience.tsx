import { motion } from 'motion/react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';
import { Building2, MapPin } from 'lucide-react';

export default function Experience() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVarsLeft = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const itemVarsRight = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="experience" className="py-20 px-6 md:px-12 relative overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-surface/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader 
          number="03" 
          category="EXPERIENCE" 
          title="Where I've trained & interned." 
          subtitle="A focused timeline of internships and trainee roles that shaped my hands-on understanding."
        />

        <div className="relative mt-20">
          {/* Vertical Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-4 sm:left-1/2 top-0 w-[1px] bg-gradient-to-b from-brand/50 via-border to-transparent justify-center -translate-x-1/2 hidden md:block" 
          />

          <motion.div 
            variants={containerVars}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-24"
          >
            {DATA.experience.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={exp.role + exp.company} className="relative">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="absolute left-4 sm:left-1/2 top-4 w-4 h-4 rounded-full bg-bg border-4 border-brand -translate-x-1/2 z-20 hidden md:block"
                  >
                    <motion.div 
                      animate={{ 
                        scale: [1, 2, 1],
                        opacity: [0.3, 0, 0.3]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-[-4px] rounded-full bg-brand"
                    />
                  </motion.div>
                  
                  <div className={`flex flex-col lg:flex-row items-center gap-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    {/* Content Card */}
                      <motion.div 
                        variants={isEven ? itemVarsLeft : itemVarsRight}
                        whileHover={{ scale: 1.01, x: isEven ? -10 : 10 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full lg:w-1/2 cursor-pointer transition-all duration-300"
                      >
                        <div className={`bg-surface border border-border rounded-3xl p-8 hover:border-brand/40 active:ring-2 active:ring-brand transition-all duration-500 group ${isEven ? 'lg:translate-x-[-10px]' : 'lg:translate-x-[10px] shadow-2xl shadow-brand/5'}`}>
                        <h3 className="text-2xl font-bold text-text mb-2 tracking-tight group-hover:text-brand transition-colors">{exp.role}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-text/50 text-sm mb-6 uppercase tracking-widest font-bold">
                          <span className="flex items-center gap-2"><Building2 size={14} /> {exp.company}</span>
                          <span className="flex items-center gap-2"><MapPin size={14} /> {exp.location}</span>
                        </div>
                        <ul className="space-y-4">
                          {exp.points.map((point, i) => (
                            <li key={i} className="flex items-start gap-4 text-text/60 leading-relaxed group/item cursor-default text-balance">
                              <span className="text-brand shrink-0 mt-1 font-bold opacity-30 group-hover/item:opacity-100 transition-opacity">›</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
 
                    {/* Period Label */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className={`w-full lg:w-1/2 flex justify-center lg:px-12 ${isEven ? 'lg:justify-start' : 'lg:justify-end'}`}
                    >
                      <div className="px-6 py-2 bg-text/5 border border-border rounded-full text-xs font-bold text-brand uppercase tracking-[0.2em]">
                        {exp.period}
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
