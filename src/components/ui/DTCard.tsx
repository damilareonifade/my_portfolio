"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface DTCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function DTCard({
  children,
  className,
  hover = true,
}: DTCardProps) {
  return (
    <motion.div
      className={cn(
        "rounded-2xl bg-white p-6 md:p-8 shadow-sm border border-neutral-200",
        className
      )}
      whileHover={
        hover
          ? { y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }
          : undefined
      }
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
