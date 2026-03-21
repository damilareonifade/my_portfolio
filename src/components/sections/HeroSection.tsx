"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PERSONAL, TECH_LOGOS } from "@/lib/constants";
import DTText from "@/components/ui/DTText";
import DTButton from "@/components/ui/DTButton";
import ShapeCluster from "@/components/decorative/ShapeCluster";

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
      <div className="mx-auto max-w-[1280px] w-full px-5 md:px-10 lg:px-20 xl:px-28 pt-24 pb-16">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {/* Text Column */}
          <div className="flex flex-col gap-6">
            <motion.div variants={itemVariants}>
              <DTText variant="label" className="text-primary-500 mb-2">
                Hi, I&apos;m {PERSONAL.firstName}
              </DTText>
            </motion.div>

            <motion.div variants={itemVariants}>
              <DTText variant="display-xl" className="whitespace-pre-line">
                {PERSONAL.heroHeadline}
              </DTText>
            </motion.div>

            <motion.div variants={itemVariants}>
              <DTText variant="body-lg" className="max-w-lg">
                {PERSONAL.heroSubtext}
              </DTText>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-2">
              <DTButton variant="primary" size="lg" href="#projects">
                View Projects
              </DTButton>
              <DTButton variant="outline" size="lg" href="#contact">
                Get in Touch
              </DTButton>
            </motion.div>
          </div>

          {/* Image Column */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <ShapeCluster variant="hero" />
              <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden bg-neutral-100">
                <Image
                  src="/images/hero-photo.jpg"
                  alt={`Photo of ${PERSONAL.name}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Tech Logo Bar */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
          className="mt-20 border-t border-neutral-200 pt-10"
        >
          <DTText variant="body-sm" className="text-center mb-6">
            Technologies I Work With
          </DTText>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {TECH_LOGOS.map((logo) => (
              <DTText
                key={logo}
                variant="body-md"
                as="span"
                className="text-neutral-300 font-semibold text-lg tracking-wide"
              >
                {logo}
              </DTText>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
