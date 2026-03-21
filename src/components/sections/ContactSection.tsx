"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import DTText from "@/components/ui/DTText";
import DTButton from "@/components/ui/DTButton";
import DTInput from "@/components/ui/DTInput";
import SectionWrapper from "@/components/shared/SectionWrapper";
import ShapeCluster from "@/components/decorative/ShapeCluster";

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
  };

  return (
    <SectionWrapper id="contact" alternate>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: CTA text */}
        <motion.div variants={itemVariants} className="relative flex flex-col gap-6">
          <ShapeCluster variant="contact" />
          <DTText variant="display-lg" className="relative z-10 whitespace-pre-line">
            {"Have a project?\nLet's talk!"}
          </DTText>
          <DTText variant="body-lg" className="relative z-10 max-w-md">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </DTText>
          <div className="relative z-10 flex flex-col gap-3 mt-4">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-primary-500" />
              <DTText variant="body-md" as="span" className="text-neutral-700">
                {PERSONAL.email}
              </DTText>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-primary-500" />
              <DTText variant="body-md" as="span" className="text-neutral-700">
                Lagos, Nigeria
              </DTText>
            </div>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div variants={itemVariants}>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-neutral-200"
          >
            <DTInput
              label="Name"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <DTInput
              label="Email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <DTInput
              label="Message"
              name="message"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              multiline
              rows={5}
              required
            />
            <DTButton variant="primary" size="lg" type="submit" className="w-full mt-2">
              Send Message
            </DTButton>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
