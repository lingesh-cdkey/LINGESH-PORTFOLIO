import { motion } from 'motion/react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';
import { Award, Briefcase, Globe, Monitor, Sparkles, BarChart3, Cpu, Database } from 'lucide-react';

export default function Certifications() {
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
    <section id="certifications" className="py-20 px-6 md:px-12 bg-bg relative">
      <div className="absolute inset-0 bg-surface/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader 
          number="05" 
          category="CERTIFICATIONS" 
          title="Continuous learning, validated." 
          subtitle="Workshops and online certifications that have shaped my skill direction in data, AI, and front-end development."
        />

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {DATA.certifications.map((cert) => (
            <motion.div 
              key={cert.id}
              variants={itemVars}
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.98 }}
              className="bg-surface border border-border rounded-3xl p-8 group hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10 transition-all duration-500 relative cursor-pointer flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand/20 transition-all duration-500">
                  {cert.id === '01' && <Sparkles className="text-brand" size={28} />}
                  {cert.id === '02' && <BarChart3 className="text-brand" size={28} />}
                  {cert.id === '03' && <Monitor className="text-brand" size={28} />}
                  {cert.id === '04' && <Cpu className="text-brand" size={28} />}
                  {cert.id === '05' && <Database className="text-brand" size={28} />}
                </div>
                <span className="text-[10px] text-brand/40 font-bold tracking-widest uppercase bg-brand/5 px-2 py-1 rounded-md">
                  CERT 0{cert.id}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-text mb-2 leading-snug tracking-tight group-hover:text-brand transition-colors">
                {cert.title}
              </h3>
              <p className="text-sm text-text/40 font-medium mt-auto">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
