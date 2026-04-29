"use client";

import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { useRef } from "react";

const contactLinks = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "(63) 98451-6123",
    href: "https://wa.me/5563984516123",
    color: "#25D366",
  },
  {
    icon: Mail,
    label: "Email",
    value: "lucasamaraldefreitas5@gmail.com",
    href: "mailto:lucasamaraldefreitas5@gmail.com",
    color: "#7C6FF7",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/lucas-amfr",
    href: "https://www.linkedin.com/in/lucas-amfr/",
    color: "#0077B5",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Lucas-Amaral-D",
    href: "https://github.com/Lucas-Amaral-D",
    color: "#15162B",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contato" className="relative overflow-hidden bg-white py-24 sm:py-32" ref={ref}>
      <div className="absolute inset-0 contact-lines opacity-80" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="tag-pill mb-6">Contato</span>
          <h2 className="text-4xl font-black leading-tight tracking-normal text-[#15162B] sm:text-6xl">
            Vamos conversar sobre a próxima entrega?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#4A4A6A]">
            Estou aberto a oportunidades, projetos e conversas técnicas. Se você procura alguém com iniciativa,
            visão de produto e mão na massa para construir software, pode me chamar.
          </p>

          <motion.a
            href="https://wa.me/5563984516123"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-[#25D366] px-8 py-4 text-base font-black text-white shadow-xl shadow-[#25D366]/20 transition-colors hover:bg-[#20BD5B]"
          >
            <MessageCircle size={22} />
            Falar no WhatsApp
          </motion.a>
          <p className="mt-3 text-xs font-medium text-[#777895]">Resposta rápida - sem compromisso</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.22, duration: 0.55 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {contactLinks.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.25 + index * 0.06, duration: 0.45 }}
                className="rounded-2xl border border-[#E7E8F2] bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#15162B]/8"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${item.color}16`, color: item.color }}>
                  <Icon size={20} />
                </div>
                <p className="text-xs font-black uppercase text-[#777895]">{item.label}</p>
                <p className="mt-2 break-words text-sm font-bold leading-6 text-[#15162B]">{item.value}</p>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E7E8F2] bg-[#F8F9FB] px-4 py-2 text-sm font-semibold text-[#777895]"
        >
          <MapPin size={15} />
          Palmas, Tocantins - Brasil
        </motion.div>
      </div>
    </section>
  );
}
