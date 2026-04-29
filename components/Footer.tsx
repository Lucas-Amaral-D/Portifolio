"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/5563984516123"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.35, type: "spring" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/30 sm:bottom-6 sm:right-6"
      aria-label="Falar no WhatsApp"
    >
      <span className="absolute h-full w-full rounded-full bg-[#25D366] opacity-25 motion-safe:animate-ping" />
      <MessageCircle className="relative" size={27} />
    </motion.a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#E7E8F2] bg-[#F8F9FB] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="relative h-9 w-9 overflow-hidden rounded-xl border border-[#DDE1F5] bg-white shadow-sm">
            <Image src="/logo-la-cropped.png" alt="Logo LA" fill sizes="36px" className="object-cover" />
          </span>
          <span className="text-sm font-black text-[#15162B]">Lucas Amaral</span>
        </div>

        <p className="text-center text-xs font-medium text-[#777895]">
          © {new Date().getFullYear()} Lucas Amaral de Freitas - Full-Stack Developer em Palmas, TO
        </p>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Lucas-Amaral-D"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 text-[#777895] transition-colors hover:bg-white hover:text-[#15162B]"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/lucas-amfr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg p-2 text-[#777895] transition-colors hover:bg-white hover:text-[#0077B5]"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
