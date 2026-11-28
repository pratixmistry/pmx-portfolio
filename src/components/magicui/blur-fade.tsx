import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  delay?: number;
  yOffset?: number;
  inViewMargin?: string;
  blur?: string;
}

// Progressive enhancement: the server renders content fully visible, so it
// shows without JavaScript and on slow devices. After hydration, only content
// that is still below the fold is hidden, then blurs in as it scrolls into
// view. Content already on screen never flashes, and nothing animates when
// the visitor prefers reduced motion.
const BlurFade = ({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  inViewMargin = "-50px",
  blur = "6px",
}: BlurFadeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [deferred, setDeferred] = useState(false);
  const isInView = useInView(ref, {
    once: true,
    margin: inViewMargin as any,
  });

  useLayoutEffect(() => {
    if (reduceMotion || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight) {
      setDeferred(true);
    }
  }, [reduceMotion]);

  const defaultVariants: Variants = {
    hidden: { y: -yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: `blur(0px)` },
  };
  const hidden = deferred && !isInView;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={hidden ? "hidden" : "visible"}
      variants={variant || defaultVariants}
      transition={
        hidden
          ? { duration: 0 }
          : { delay: 0.04 + delay, duration, ease: "easeOut" }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default BlurFade;
