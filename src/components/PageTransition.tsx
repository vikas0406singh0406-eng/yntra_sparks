import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to top on page transition
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    if (elementRef.current) {
      // Create a nice, premium fade and slight shift upwards
      gsap.fromTo(
        elementRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', clearProps: 'all' }
      );
    }
  }, [children]);

  return (
    <div ref={elementRef} className="w-full">
      {children}
    </div>
  );
};
