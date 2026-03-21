"use client";

import { motion } from "framer-motion";
import { Globe, Smartphone, Server } from "lucide-react";
import { PERSONAL, SERVICES, STATS } from "@/lib/constants";
import DTText from "@/components/ui/DTText";
import DTCard from "@/components/ui/DTCard";
import SectionWrapper from "@/components/shared/SectionWrapper";

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const iconMap: Record<string, React.ReactNode> = {
  globe: <Globe size={28} className="text-primary-500" />,
  smartphone: <Smartphone size={28} className="text-primary-500" />,
  server: <Server size={28} className="text-primary-500" />,
};

export default function AboutSection() {
  return (
    <SectionWrapper id="about" alternate>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Services Column */}
        <motion.div variants={itemVariants} className="flex flex-col gap-6">
          <DTText variant="label" className="text-primary-500">
            What I Do
          </DTText>
          <div className="flex flex-col gap-4">
            {SERVICES.map((service) => (
              <DTCard key={service.title} hover={false} className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  {iconMap[service.icon]}
                </div>
                <div>
                  <DTText variant="heading-sm" className="mb-1">
                    {service.title}
                  </DTText>
                  <DTText variant="body-md">{service.description}</DTText>
                </div>
              </DTCard>
            ))}
          </div>
        </motion.div>

        {/* About Text + Stats Column */}
        <motion.div variants={itemVariants} className="flex flex-col gap-8">
          <div>
            <DTText variant="display-lg" className="mb-4">
              About me
            </DTText>
            <DTText variant="body-lg">{PERSONAL.aboutText}</DTText>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <DTText variant="heading-lg" className="text-primary-500">
                  {stat.value}
                </DTText>
                <DTText variant="body-sm">{stat.label}</DTText>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
