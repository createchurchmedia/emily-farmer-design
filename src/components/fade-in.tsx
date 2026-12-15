import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Image/card variant: a slight scale instead of a 24px rise. Opacity stays 1. */
  scaleIn?: boolean;
  as?: "div" | "li";
};

/**
 * Always painted at full opacity, including SSR, so a reload or a screenshot
 * that never scrolls cannot blank a section. After hydration, content that is
 * still below the fold may rise into place. Reduced motion and a 1.5s timeout
 * both skip that motion and leave the element fully visible.
 */
export function FadeIn({ children, className, scaleIn = false, as = "div" }: FadeInProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [motionOn, setMotionOn] = useState(false);

  useEffect(() => {
    if (reduce !== false) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const onScreen = rect.top < vh * 0.95 && rect.bottom > 0;
    if (onScreen) return;

    setMotionOn(true);
    const timer = window.setTimeout(() => setMotionOn(false), 1500);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  if (reduce !== false || !motionOn) {
    const Tag = as;
    return (
      <Tag ref={ref as never} className={className} style={{ opacity: 1, transform: "none" }}>
        {children}
      </Tag>
    );
  }

  const Component = as === "li" ? motion.li : motion.div;
  const hidden = scaleIn ? { opacity: 1, scale: 0.96, y: 0 } : { opacity: 1, y: 24, scale: 1 };
  const shown = { opacity: 1, y: 0, scale: 1 };

  return (
    <Component
      className={className}
      style={{ opacity: 1 }}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </Component>
  );
}
