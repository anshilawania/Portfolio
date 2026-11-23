"use client";
import { ReactNode } from "react";
import { motion, easeInOut } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
};

type SectionMotionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  viewportAmount?: number;
};

export default function SectionMotion({
  children,
  className = "",
  delay = 0,
  id,
  viewportAmount = 0.3,
}: SectionMotionProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: viewportAmount }}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
