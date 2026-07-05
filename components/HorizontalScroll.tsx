'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function HorizontalScroll({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Calculate the x translation based on the number of slides
  // We have 6 slides, so it scrolls by -83.33% (5/6) of the total width
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-83.333333%']);

  return (
    <section ref={targetRef} className="relative h-[600vh] bg-slate-50">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex">
          {children}
        </motion.div>
      </div>
      
    </section>
  );
}
