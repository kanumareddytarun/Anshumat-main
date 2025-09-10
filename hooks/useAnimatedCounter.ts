
import { useState, useEffect, useRef } from 'react';

const useAnimatedCounter = <T extends HTMLElement,>(end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<T>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const start = 0;
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const currentCount = Math.floor(start + (end - start) * percentage);
      setCount(currentCount);

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        animationFrameId = requestAnimationFrame(animate);
        if (ref.current) {
          observer.current?.unobserve(ref.current);
        }
      }
    };

    observer.current = new IntersectionObserver(handleIntersect, { threshold: 0.5 });
    if (ref.current) {
      observer.current.observe(ref.current);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (ref.current) {
        observer.current?.unobserve(ref.current);
      }
    };
  }, [end, duration]);

  return { count, ref };
};

export default useAnimatedCounter;
