import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Briefcase, FileDown, MessageSquare, PanelsTopLeft } from 'lucide-react';
import { DATA } from '../data';
import profilePhoto from '../assets/images/main.png';

export default function Hero() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="home" className="min-h-screen pt-32 px-6 md:px-12 flex flex-col justify-center relative overflow-hidden">
      {/* Background Decor */}

      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10"
      >
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7">
          <motion.div variants={itemVars} className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 border border-brand/30 bg-brand/5 text-brand px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
              {DATA.status.label}
            </div>
            <div className="flex items-center gap-2 border border-text/10 bg-text/5 text-text/50 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <MapPin size={12} />
              {DATA.location}
            </div>
          </motion.div>

          <motion.p variants={itemVars} className="text-text/40 text-xs font-bold uppercase tracking-[0.4em] mb-6">HI, MY NAME IS</motion.p>
          
          <motion.h1 
            variants={itemVars} 
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8 tracking-tighter text-text"
          >
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap"
            >
              {DATA.name.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.div>
            <span className="text-brand block mt-2 lg:inline lg:mt-0">
              I build for the web<motion.span 
                animate={{ opacity: [1, 0, 1] }} 
                transition={{ duration: 0.8, repeat: Infinity, ease: "steps(1)" }}
                className="text-brand"
              >_</motion.span>
            </span>
          </motion.h1>

          <motion.p variants={itemVars} className="text-base sm:text-lg text-text/50 mb-10 max-w-xl leading-relaxed text-balance">
            {DATA.bio}
          </motion.p>


          <motion.div variants={itemVars} className="flex flex-wrap gap-3 mb-12">
            {DATA.specialties.map(spec => (
              <span key={spec} className="px-3 py-1 bg-text/5 border border-text/10 rounded-full text-[9px] font-bold text-text/30 uppercase tracking-widest">{spec}</span>
            ))}
          </motion.div>

          <motion.div variants={itemVars} className="grid grid-cols-1 xs:grid-cols-2 gap-4 lg:flex lg:flex-wrap">
            <a href="#contact" className="btn-brand group">
              <Briefcase size={18} />
              <span>Hire Me</span>
              <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400 }}>→</motion.span>
            </a>
            <a href="#projects" className="btn-outline">
              <PanelsTopLeft size={18} />
              <span>Projects</span>
            </a>
            <a href="#resume" className="btn-outline">
              <FileDown size={18} />
              <span>Resume</span>
            </a>
            <a href="#contact" className="btn-outline">
              <MessageSquare size={18} />
              <span>Contact</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Visual Card */}
        <motion.div 
          variants={itemVars}
          className="lg:col-span-5 relative"
          style={{ perspective: 1000 }}
        >
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotateY: [0, 5, 0],
              rotateX: [0, -5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.02 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute inset-0 bg-brand/20 rounded-[3rem] blur-[100px] group-hover:bg-brand/30 transition-all duration-700" />
            
            <div className="relative rounded-[3rem] overflow-hidden border border-border bg-surface shadow-2xl p-2">
              <div className="relative rounded-[2.5rem] overflow-hidden bg-text/5 group">
                <img 
                  src={profilePhoto} 
                  alt="Profile" 
                  className="w-full h-auto object-cover opacity-80 grayscale group-hover:grayscale-0 transition-all duration-700 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
              </div>
              
              <div className="absolute bottom-10 left-10 right-10">
                <motion.div 
                   whileHover={{ y: -5 }}
                   className="bg-surface/60 backdrop-blur-xl border border-border p-5 rounded-2xl flex items-center justify-between"
                >
                  <div>
                    <p className="text-[10px] text-text/40 font-bold uppercase tracking-widest mb-1">CURRENTLY</p>
                    <p className="text-sm font-bold text-text">{DATA.currentRole}</p>
                  </div>
                  <div className="text-text/20 text-[10px] font-bold">
                    CHENNAI • IN
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
