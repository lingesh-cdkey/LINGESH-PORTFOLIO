import { motion } from 'motion/react';
import { Code, Globe, BarChart3, Palette, Settings } from 'lucide-react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';

const iconMap: Record<string, any> = {
  code: Code,
  globe: Globe,
  'bar-chart': BarChart3,
  palette: Palette,
  settings: Settings
};

export default function Skills() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="skills" className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          number="02" 
          category="SKILLS" 
          title="Tools, languages & platforms I work with." 
          subtitle="A focused, practical toolkit. I prioritise the fundamentals — and pick up new tools as the role demands."
        />

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {DATA.skills.map((skill, index) => {
            const Icon = iconMap[skill.icon] || Code;
            return (
              <motion.div 
                key={skill.category}
                variants={itemVars}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className="bg-surface border border-border rounded-3xl p-8 group hover:border-brand/30 active:ring-2 active:ring-brand transition-all duration-500 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand/20 transition-all duration-500 relative overflow-hidden">
                    <Icon className="text-brand relative z-10" size={28} />
                    <motion.div 
                      animate={{ y: ["-100%", "200%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute top-0 left-0 right-0 h-[3px] bg-brand/30 blur-[4px] z-0"
                    />
                  </div>
                  <span className="text-[10px] text-brand/40 font-bold tracking-widest uppercase bg-brand/5 px-2 py-1 rounded-md">
                    0{index + 1}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-text mb-6 tracking-tight">{skill.category}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {skill.list.map(item => (
                    <motion.span 
                      key={item} 
                      whileHover={{ scale: 1.05, border: "1px solid rgba(var(--color-brand-rgb), 0.5)", color: "var(--color-text)" }}
                      className="px-3 py-1 bg-text/5 border border-border rounded-lg text-[10px] font-bold text-text/40 uppercase tracking-widest cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
