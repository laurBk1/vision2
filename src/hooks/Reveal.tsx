import type { ElementType, ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right' | 'fade';
  distance?: number;
  duration?: number;
  delay?: number;
  threshold?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Scroll-driven reveal (CSS compositor-only via animation-timeline: view()).
 * Rămâne vizibil în SSR și respectă prefers-reduced-motion.
 */
const Reveal = ({ children, className = '', as = 'div' }: RevealProps) => {
  const Tag = as as ElementType;
  return <Tag className={`ve-scroll-rise ${className}`}>{children}</Tag>;
};

export default Reveal;
