"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { fadeInUp } from "@/lib/motion";
import { SocialIcon, InstagramIcon, LinkedInIcon, EmailIcon } from "./ui/SocialIcons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="bg-slate-950 border-t border-white/10 py-12 md:py-16 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="#hero"
              className="flex items-center gap-3 text-white font-bold text-xl mb-4 group"
            >
              <Image
                src="/matrix-logo.png"
                alt="Matrix Social Labs Logo"
                width={48}
                height={48}
                className="w-12 h-12 rounded-lg object-cover ring-1 ring-white/10 group-hover:ring-violet-500/50 transition-all"
                priority
              />
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-violet-400 group-hover:to-cyan-400 transition-all">
                Matrix Social Labs
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md mb-6">
              A startup studio building emotionally intelligent, socially-driven
              digital products. Our flagship product is Blend&apos;n — a real-time
              connection and engagement app for events and city hotspots.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <SocialIcon
                href="https://www.linkedin.com/company/matrix-social-labs/"
                label="Follow Matrix Social Labs on LinkedIn"
              >
                <LinkedInIcon />
              </SocialIcon>
              <SocialIcon
                href="https://www.instagram.com/matrix.social.labs/"
                label="Follow Matrix Social Labs on Instagram"
              >
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon
                href="https://www.instagram.com/blendn.social/"
                label="Follow Blend'n on Instagram"
              >
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon
                href="mailto:contact@matrixsociallabs.com"
                label="Email us"
              >
                <EmailIcon />
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Studio", href: "#studio" },
                { name: "Blend'n", href: "#blendn" },
                { name: "For Organisers", href: "#organisers" },
                { name: "Team", href: "#team" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white hover:translate-x-1 transition-all text-sm inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-2 mb-6">
              <li>
                <a
                  href="https://blendn.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm inline-flex items-center gap-1"
                >
                  Blend&apos;n App
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://organizers.blendn.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-violet-400 transition-colors text-sm inline-flex items-center gap-1"
                >
                  For Organisers
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
            </ul>

            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:contact@matrixsociallabs.com"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  contact@matrixsociallabs.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} Matryx Social Labs Private Limited. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Brand name: Matrix Social Labs
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://blendn.app/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="https://blendn.app/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Terms
              </a>
              <a
                href="https://blendn.app/community-guidelines"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Community Guidelines
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
