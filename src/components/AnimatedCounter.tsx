import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, suffix = '', duration = 1.8 }) => {
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const countObj = { val: 0 };

    const anim = gsap.to(countObj, {
      val: end,
      duration: duration,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (element) {
          element.innerText = Math.floor(countObj.val).toLocaleString() + suffix;
        }
      },
    });

    return () => {
      anim.kill();
      if (ScrollTrigger.getById(element.id)) {
        ScrollTrigger.getById(element.id)?.kill();
      }
    };
  }, [end, suffix, duration]);

  return (
    <span ref={counterRef} className="tabular-nums font-bold text-brand-orange font-display">
      0{suffix}
    </span>
  );
};
export default AnimatedCounter;
