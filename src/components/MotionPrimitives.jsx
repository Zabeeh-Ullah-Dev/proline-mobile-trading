import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const PRECISION_EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, className = '', delay = 0, y = 18 }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReduced ? 0 : 0.55, delay, ease: PRECISION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BlurWordReveal({ text, className = '', delay = 0.05 }) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55,
            delay: delay + idx * 0.055,
            ease: PRECISION_EASE,
          }}
          className="inline-block me-[0.26em] last:me-0 will-change-[transform,opacity,filter]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function ClipReveal({ children, className = '', delay = 0.1 }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReduced ? 0 : 0.72, delay, ease: PRECISION_EASE }}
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
  distance = 24,
  scaleFrom = 1.06,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-distance, distance]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [scaleFrom, 1.02, scaleFrom]
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        style={{ y, scale }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

export function RuleDraw({ className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: prefersReduced ? 0 : 0.65, delay, ease: PRECISION_EASE }}
      className={`origin-left rtl:origin-right will-change-transform ${className}`}
    />
  );
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    x.set(Math.max(-6, Math.min(6, offsetX)));
    y.set(Math.max(-4, Math.min(4, offsetY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`btn-shine ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function CountUp({ target, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!inView || prefersReduced) {
      setVal(target);
      return;
    }
    let frame = 0;
    const totalFrames = 26;
    const start = decimals > 0 ? Math.max(0, target - 1.2) : Math.max(0, target - 80);
    const id = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start + (target - start) * eased;
      setVal(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next));
      if (progress >= 1) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [inView, target, decimals, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : val}
    </span>
  );
}
