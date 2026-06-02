import { motion } from 'motion/react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="education" className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          number="06" 
          category="EDUCATION" 
          title="Academic foundation." 
          subtitle="From schooling to engineering — the path that built my fundamentals."
        />

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {DATA.education.map((edu) => (
            <motion.div 
              key={`${edu.school}-${edu.degree}`}
              variants={itemVars}
              whileHover={{ y: -5 }}
              className="bg-surface border border-border rounded-3xl p-8 group hover:border-brand/30 transition-all duration-500 flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand/20 transition-all duration-500">
                  <GraduationCap className="text-brand" size={28} />
                </div>
                <span className="px-3 py-1 bg-brand/5 border border-brand/10 rounded-lg text-[8px] font-bold text-brand/60 uppercase tracking-widest whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-text mb-4 leading-tight tracking-tight group-hover:text-brand transition-colors flex-grow">
                {edu.school}
              </h3>
              
              <p className="text-sm font-bold text-text/40 uppercase tracking-widest">
                {edu.degree}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
