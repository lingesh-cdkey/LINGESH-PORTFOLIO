import { motion } from 'motion/react';

interface SectionHeaderProps {
  number: string;
  category: string;
  title: string;
  subtitle: string;
}

export default function SectionHeader({ number, category, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-16"
    >
      <div className="flex items-center gap-4 text-brand text-xs font-bold uppercase tracking-[0.4em] mb-6">
        <span>// {number} — {category}</span>
      </div>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight flex flex-wrap">
        {title.split(' ').map((word, i) => (
          <span key={i} className="inline-block mr-[0.2em] overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>
      <p className="text-base sm:text-lg md:text-xl text-text/50 max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
}
