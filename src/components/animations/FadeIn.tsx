import { motion } from 'framer-motion';
import { ReactNode, useEffect, useState } from 'react';

interface FadeInProps {
  children?: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  from?: 'top' | 'bottom' | 'left' | 'right' | 'none';
  distance?: number;
  style?: React.CSSProperties;
}

export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.6,
  className = '',
  from = 'bottom',
  distance = 20,
  style = {},
}: FadeInProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const direction = {
    top: { y: -distance },
    bottom: { y: distance },
    left: { x: -distance },
    right: { x: distance },
    none: { x: 0, y: 0 },
  };

  const initial = from === 'none' ? { opacity: 0 } : { ...direction[from], opacity: 0 };

  return (
    <motion.div
      initial={initial}
      animate={isMounted ? { x: 0, y: 0, opacity: 1 } : initial}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};
