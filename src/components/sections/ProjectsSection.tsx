"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import DTText from "@/components/ui/DTText";
import DTButton from "@/components/ui/DTButton";
import DTBadge from "@/components/ui/DTBadge";
import DTCard from "@/components/ui/DTCard";
import SectionWrapper from "@/components/shared/SectionWrapper";

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <motion.div variants={itemVariants} className="text-center mb-16">
        <DTText variant="label" className="text-primary-500 mb-3">
          My Work
        </DTText>
        <DTText variant="display-lg">Projects</DTText>
      </motion.div>

      <div className="flex flex-col gap-16">
        {PROJECTS.map((project, i) => {
          const isEven = i % 2 === 1;

          return (
            <motion.div key={project.title} variants={itemVariants}>
              <DTCard
                hover
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  isEven ? "lg:direction-rtl" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative h-56 md:h-72 rounded-xl overflow-hidden bg-neutral-100 ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div
                  className={`flex flex-col gap-4 ${
                    isEven ? "lg:order-1 lg:text-right lg:items-end" : ""
                  }`}
                >
                  <DTText variant="heading-lg">{project.title}</DTText>
                  <DTText variant="body-md" className="max-w-md">
                    {project.description}
                  </DTText>

                  <div
                    className={`flex flex-wrap gap-2 ${
                      isEven ? "lg:justify-end" : ""
                    }`}
                  >
                    {project.tags.map((tag) => (
                      <DTBadge key={tag}>{tag}</DTBadge>
                    ))}
                  </div>

                  <div
                    className={`flex gap-3 mt-2 ${
                      isEven ? "lg:justify-end" : ""
                    }`}
                  >
                    <DTButton variant="primary" size="sm" href={project.github}>
                      <Github size={16} className="mr-2" />
                      GitHub
                    </DTButton>
                    <DTButton variant="ghost" size="sm" href={project.live}>
                      View Project
                      <ExternalLink size={14} className="ml-1" />
                    </DTButton>
                  </div>
                </div>
              </DTCard>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
