"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-[#E7E8F2] bg-white/82 py-3 shadow-sm backdrop-blur-xl" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#" className="flex items-center gap-3" aria-label="Voltar ao topo">
          <span className="relative h-10 w-10 overflow-hidden rounded-xl border border-[#DDE1F5] bg-white shadow-sm">
            <Image src="/logo-la-cropped.png" alt="Logo LA" fill sizes="40px" className="object-cover" priority />
          </span>
          <span className="text-sm font-bold tracking-tight text-[#15162B]">Lucas Amaral</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-[#4A4A6A] transition-colors hover:bg-[#EEF0FF] hover:text-[#5B50D9]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="/curriculo-lucas-amaral.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDE1F5] bg-white px-4 py-2 text-sm font-semibold text-[#15162B] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7C6FF7] hover:text-[#5B50D9]"
          >
            <Download size={15} />
            Currículo
          </a>
          <a
            href="https://wa.me/5563984516123"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#15162B] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#5B50D9]"
          >
            <MessageCircle size={15} />
            Falar agora
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-[#15162B] transition-colors hover:bg-[#EEF0FF] md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E7E8F2] bg-white/94 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#4A4A6A] transition-colors hover:bg-[#EEF0FF] hover:text-[#5B50D9]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/curriculo-lucas-amaral.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDE1F5] px-4 py-3 text-sm font-bold text-[#15162B]"
              >
                <Download size={15} />
                Baixar currículo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
