import React, { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export default function BackgroundDecor() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 300 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const parallaxX = useSpring(mouseX, { damping: 100, stiffness: 100 });
  const parallaxY = useSpring(mouseY, { damping: 100, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Mouse Follower Glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-brand/5 rounded-full blur-[120px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Glassy Spheres */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`sphere-${i}`}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{
            x: [
              Math.random() * 100 + "%", 
              Math.random() * 100 + "%", 
              Math.random() * 100 + "%"
            ],
            y: [
              Math.random() * 100 + "%", 
              Math.random() * 100 + "%", 
              Math.random() * 100 + "%"
            ],
          }}
          transition={{
            duration: Math.random() * 30 + 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-64 h-64 rounded-full opacity-[0.03] light:opacity-[0.06]"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(var(--color-brand-rgb), 1) 0%, transparent 70%)',
            boxShadow: 'inset -20px -20px 50px rgba(0,0,0,0.5), 20px 20px 50px rgba(var(--color-brand-rgb), 0.2)',
            x: parallaxX,
            y: parallaxY,
            translateX: i % 2 === 0 ? '-50%' : '50%',
            translateY: i % 2 === 0 ? '-50%' : '50%',
          }}
        />
      ))}

      {/* Rotating Tech Lines */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-[0.02] light:opacity-[0.05]"
      >
        <svg width="100%" height="100%" style={{ color: 'var(--color-text)' }}>
          <circle cx="50%" cy="50%" r="20%" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 20" />
          <circle cx="50%" cy="50%" r="35%" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 15" />
          <circle cx="50%" cy="50%" r="45%" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="20 40" />
        </svg>
      </motion.div>

      {/* Grid Pattern Removed */}

      {/* Subtle Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.3 + 0.1
          }}
          animate={{
            y: ["-10%", "110%"],
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: "linear",
            delay: i * 2,
          }}
          className="absolute w-1 h-1 bg-brand rounded-full blur-[1px]"
        />
      ))}
      
      {/* Floating Blobs */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[120px]"
        style={{
          translateX: parallaxX,
          translateY: parallaxY,
        }}
      />
      
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 120, -40, 0],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-brand/5 rounded-full blur-[100px]"
        style={{
          translateX: parallaxX,
          translateY: parallaxY,
        }}
      />

      <motion.div
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg"
      />
    </div>
  );
}
