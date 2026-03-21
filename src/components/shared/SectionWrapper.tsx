"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  alternate?: boolean;
}

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

export default function SectionWrapper({
  id,
  children,
  className,
  alternate = false,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={cn(
        "px-5 md:px-10 lg:px-20 xl:px-28 py-20 md:py-28",
        alternate ? "bg-neutral-50" : "bg-white",
        className
      )}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="mx-auto max-w-[1280px]">{children}</div>
    </motion.section>
  );
}
