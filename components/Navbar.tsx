"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Button from "./ui/Button";

const navLinks = [
  { name: "Studio", href: "#studio" },
  { name: "Blend'n", href: "#blendn" },
  { name: "For Organisers", href: "#organisers" },
  { name: "Team", href: "#team" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{ willChange: "transform, opacity" }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-950/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="#hero"
              className="flex items-center gap-3 text-white font-bold text-lg md:text-xl group"
              aria-label="Matrix Social Labs - Home"
            >
              <div className="relative">
                <Image
                  src="/matrix-logo.png"
                  alt="Matrix Social Labs Logo"
                  width={48}
                  height={48}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover ring-1 ring-white/10 group-hover:ring-violet-500/50 transition-all"
                  priority
                />
              </div>
              <span className="hidden sm:inline bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Matrix Social Labs
              </span>
              <span className="sm:hidden">Matrix</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
                >
                  {link.name}
                </Link>
              ))}
              <Button href="#contact" size="sm">
                Talk to Us
              </Button>
            </div>

            {/* Mobile Menu Button - Hidden when menu is open */}
            {!isMobileMenuOpen && (
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
                aria-label="Open menu"
                aria-expanded={false}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl lg:hidden"
            onClick={closeMobileMenu}
          >
            {/* Close button - Positioned relative to overlay, outside content container */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                closeMobileMenu();
              }}
              className="fixed top-4 right-4 p-3 text-gray-300 hover:text-white active:text-white z-[60] bg-slate-900/80 rounded-lg backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all touch-manipulation"
              aria-label="Close menu"
              type="button"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center justify-center min-h-screen gap-8 p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="text-2xl font-semibold text-gray-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <Button href="#contact" size="lg" onClick={closeMobileMenu}>
                  Talk to Us
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

