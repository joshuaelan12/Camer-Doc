'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 600,
  distance = 40,
  className,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const getTransform = () => {
      switch (direction) {
        case 'up':    return `translateY(${distance}px)`;
        case 'down':  return `translateY(-${distance}px)`;
        case 'left':  return `translateX(-${distance}px)`;
        case 'right': return `translateX(${distance}px)`;
        default:      return 'none';
      }
    };

    el.style.opacity = '0';
    el.style.transform = getTransform();
    el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    el.style.transitionDelay = `${delay}ms`;

    const show = () => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    };

    const hide = () => {
      el.style.opacity = '0';
      el.style.transform = getTransform();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show();
            if (once) observer.unobserve(el);
          } else if (!once) {
            hide();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, delay, duration, distance, once]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
