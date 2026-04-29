"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { useRef } from "react";
import FloatingCode from "./FloatingCode";

const techs = ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Python", "Docker"];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-[#F8F9FB] pt-24">
      <motion.div style={{ y: gridY }} className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(248,249,251,0.96),rgba(238,242,255,0.78)_48%,rgba(255,255,255,0.92))]" aria-hidden="true" />
      <FloatingCode />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
        <motion.div style={{ y: contentY }} className="flex flex-col gap-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DDE1F5] bg-white/82 px-4 py-2 text-sm font-semibold text-[#4A4A6A] shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
            </span>
            Disponível para oportunidades e projetos
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase text-[#5B50D9]">
              <Sparkles size={16} />
              Full-Stack Developer em Palmas, TO
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-normal text-[#15162B] sm:text-6xl lg:text-7xl">
              Lucas Amaral cria produtos digitais com clareza, escala e impacto.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
            className="max-w-2xl text-base leading-8 text-[#4A4A6A] sm:text-lg"
          >
            Desenvolvedor Full-Stack e estudante de Engenharia de Software na ULBRA, com experiência em SaaS,
            portais de saúde, CRMs, automações e integrações. Uno raciocínio de produto, boas práticas de engenharia
            e execução rápida para transformar ideias em sistemas usáveis.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="flex flex-wrap gap-2"
          >
            {techs.map((tech) => (
              <span key={tech} className="tag-pill code-text text-xs">
                {tech}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.55 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="https://wa.me/5563984516123"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15162B] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#15162B]/15 transition-all hover:-translate-y-0.5 hover:bg-[#5B50D9]"
            >
              <MessageCircle size={17} />
              Chamar para entrevista
            </a>
            <a
              href="/curriculo-lucas-amaral.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#DDE1F5] bg-white px-6 py-3.5 text-sm font-bold text-[#15162B] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7C6FF7] hover:text-[#5B50D9]"
            >
              <Download size={17} />
              Baixar currículo
            </a>
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-xl px-2 py-3.5 text-sm font-bold text-[#5B50D9] transition-colors hover:text-[#15162B]"
            >
              Ver projetos
              <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
            className="grid max-w-2xl grid-cols-3 gap-3 border-t border-[#E7E8F2] pt-5"
          >
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: photoY }}
          className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
        >
          <div className="absolute -inset-5 rotate-3 rounded-[2rem] border border-[#DDE1F5] bg-white/45 shadow-2xl shadow-[#7C6FF7]/10" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-[#15162B] shadow-2xl shadow-[#15162B]/18">
            <div className="relative aspect-[4/5] min-h-[520px] sm:min-h-[580px] lg:min-h-[620px]">
              <Image
                src="/lucas-photo.jpeg"
                alt="Lucas Amaral de Freitas"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                priority
                className="object-cover object-[56%_50%]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,22,43,0.03)_35%,rgba(21,22,43,0.84)_100%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-white/78">
                  <MapPin size={15} />
                  Palmas, Tocantins
                </p>
                <h2 className="text-2xl font-black">Lucas Amaral de Freitas</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-white/78">
                  Full-stack com repertório em saúde, educação, automação e produtos SaaS.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
