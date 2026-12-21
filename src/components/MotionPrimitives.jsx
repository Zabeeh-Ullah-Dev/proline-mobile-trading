import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const PRECISION_EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, className, delay = 0, y = 20 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: PRECISION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImageFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  distance = 28,
  scaleFrom = 1.07,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleFrom, 1.03, scaleFrom]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        style={{ y, scale }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

export function RuleDraw({ className = '', delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, delay, ease: PRECISION_EASE }}
      className={`origin-left rtl:origin-right will-change-transform ${className}`}
    />
  );
}
