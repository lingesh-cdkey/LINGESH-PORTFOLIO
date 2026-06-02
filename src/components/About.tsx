import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, Sparkles, Coffee } from 'lucide-react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';

export default function About() {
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
    <section id="about" className="py-20 px-6 md:px-12 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          number="01" 
          category="ABOUT" 
          title="A student developer building useful things." 
          subtitle="I'm Lingesh, a B.Tech IT student at Vel Tech (2023 - 2027), focused on turning real-world problems into clean, practical products across web, Android, UI/UX, and data."
        />

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Bio Card */}
          <motion.div 
            variants={itemVars}
            className="lg:col-span-12 bg-surface border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden group shadow-xl shadow-black/5"
          >
            <div className="absolute top-0 right-0 p-8 text-brand/20 font-mono text-xs tracking-widest uppercase">
              bio.txt
            </div>
            
            <div className="relative z-10 space-y-6">
              <p className="text-lg md:text-xl lg:text-2xl text-text/80 leading-relaxed font-medium">
                I'm a motivated <span className="text-text font-bold tracking-tight underline decoration-brand/30 underline-offset-4">B.Tech IT student</span> from Chennai, India, with hands-on experience in web development, data visualisation and database management.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-text/60 leading-relaxed">
                I've trained as a Full Stack Web Development Trainee, interned in Android development, and worked as a UI/UX Design Intern — picking up real-world workflows across the stack.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-text/60 leading-relaxed">
                Additionally, I've <span className="text-text font-medium italic">contributed to media coverage and coordination</span> across 10+ college events as part of the college media team.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-text/60 leading-relaxed">
                I'm actively looking for <span className="text-brand font-bold underline decoration-brand/30 underline-offset-4">internships and entry-level roles</span> in Full Stack, Android, UI/UX, Data Analytics, and Cloud / IT.
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard 
              icon={<GraduationCap className="text-brand" size={24} />}
              label="YEAR"
              value={DATA.about.year}
              variants={itemVars}
            />
            <StatCard 
              icon={<MapPin className="text-brand" size={24} />}
              label="BASED IN"
              value="Chennai, IN"
              variants={itemVars}
            />
             <StatCard 
              icon={<Sparkles className="text-brand" size={24} />}
              label="DOMAINS"
              value={DATA.about.domains}
              variants={itemVars}
            />
            <StatCard 
              icon={<Coffee className="text-brand" size={24} />}
              label="STATUS"
              value={DATA.about.status}
              variants={itemVars}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value, variants }: { icon: React.ReactNode, label: string, value: string, variants: any }) {
  return (
    <motion.div 
      variants={variants}
      whileHover={{ y: -5, backgroundColor: "var(--color-surface)" }}
      whileTap={{ scale: 0.98 }}
      className="bg-surface border border-border rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-colors"
    >
      <div className="w-10 h-10 rounded-xl bg-text/5 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-text/40 font-bold tracking-widest uppercase mb-1">{label}</p>
        <p className="text-lg font-bold text-text/90">{value}</p>
      </div>
    </motion.div>
  );
}
