import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { PERSONAL, NAV_LINKS } from "@/lib/constants";
import DTText from "@/components/ui/DTText";

export default function Footer() {
  const socialLinks = [
    { icon: <Github size={20} />, href: PERSONAL.socials.github, label: "GitHub" },
    { icon: <Linkedin size={20} />, href: PERSONAL.socials.linkedin, label: "LinkedIn" },
    { icon: <Twitter size={20} />, href: PERSONAL.socials.twitter, label: "Twitter" },
    { icon: <Mail size={20} />, href: `mailto:${PERSONAL.email}`, label: "Email" },
  ];

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-20 xl:px-28 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <DTText variant="heading-md" as="span" className="text-white">
              {PERSONAL.name}
            </DTText>
            <DTText variant="body-md" className="text-neutral-400 max-w-xs">
              {PERSONAL.tagline}
            </DTText>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <DTText variant="heading-sm" as="span" className="text-white mb-1">
              Quick Links
            </DTText>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-neutral-400 hover:text-primary-300 transition-colors text-sm font-[var(--font-body)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <DTText variant="heading-sm" as="span" className="text-white mb-1">
              Connect
            </DTText>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center text-neutral-400 hover:bg-primary-500 hover:text-white transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className="border-t border-neutral-700 mt-12 pt-8 text-center">
          <DTText variant="body-sm" className="text-neutral-500">
            &copy; {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.
          </DTText>
        </div>
      </div>
    </footer>
  );
}
