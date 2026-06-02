import { motion } from 'motion/react';
import { FileDown, Mail } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function Resume() {
  return (
    <section id="resume" className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface border border-border rounded-[3rem] p-8 md:p-16 relative overflow-hidden group shadow-2xl shadow-black/5"
        >
          {/* Grid Pattern Removed */}
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 text-brand text-xs font-bold uppercase tracking-[0.4em] mb-6"
              >
                <span>07 - RESUME</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="font-display text-5xl md:text-7xl font-bold mb-8 tracking-tighter leading-[0.9] text-text"
              >
                Grab my resume in <br /> one click.
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-xl text-text/50 mb-12 max-w-md leading-relaxed"
              >
                One PDF with my internships, skills, certifications, education, and contact details.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-4"
              >
                <a 
                  href="/resume.pdf" 
                  download="Lingesh_M_FullStack_Resume_Final.pdf"
                  className="btn-brand"
                >
                  <FileDown size={20} />
                  <span>Get Resume (PDF)</span>
                </a>
                <a 
                  href={`mailto:mvlingesh@gmail.com`}
                  className="btn-outline"
                >
                  <Mail size={20} className="text-brand" />
                  <span>Request via Email</span>
                </a>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
               <div className="absolute inset-0 bg-brand/10 rounded-[2rem] blur-3xl group-hover:bg-brand/20 transition-all duration-700" />
               <div className="relative aspect-[3/4] bg-surface border border-border rounded-[2rem] overflow-hidden shadow-2xl p-8 flex flex-col justify-between">
                 <div className="flex gap-2">
                   <div className="w-2 h-2 rounded-full bg-red-500/50" />
                   <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                   <div className="w-2 h-2 rounded-full bg-green-500/50" />
                 </div>
                 
                 <div className="flex-grow flex items-center justify-center relative overflow-hidden">
                    <div className="w-full h-40 bg-white/5 rounded-xl border border-white/5 relative overflow-hidden">
                      <motion.div 
                        animate={{ y: [-10, 160] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-[1px] bg-brand/50 shadow-[0_0_15px_rgba(var(--color-brand-rgb),0.5)] z-10"
                      />
                      <div className="w-full h-full p-4 space-y-2 opacity-20">
                        <div className="h-2 w-3/4 bg-white/20 rounded" />
                        <div className="h-2 w-1/2 bg-white/20 rounded" />
                        <div className="h-2 w-2/3 bg-white/20 rounded" />
                        <div className="h-2 w-1/4 bg-white/20 rounded" />
                      </div>
                    </div>
                 </div>

                 <div className="flex items-center justify-between">
                    <p className="text-[10px] text-white/20 font-mono tracking-widest uppercase">resume.pdf</p>
                    <FileDown size={14} className="text-brand" />
                 </div>
               </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
