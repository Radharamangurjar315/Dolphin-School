'use client';

import { useInView } from '@/hooks/useInView';

/* ============================================
   AnimatedSection Wrapper
   Provides a fade-in + slide-up animation
   when the section scrolls into view.
   Lightweight replacement for heavy animation libs.
   ============================================ */

export default function AnimatedSection({ children, className = '' }) {
  const { ref, isInView } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}
