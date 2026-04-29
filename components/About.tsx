"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Layers3,
  Presentation,
  Rocket,
} from "lucide-react";
import { useRef } from "react";

const timeline = [
  {
    date: "Mar 2026 - atual",
    role: "Assistente de TI",
    company: "CETEA",
    desc: "Atuei no suporte técnico corporativo com foco em agilidade e eficiência, garantindo a rápida resolução de incidentes e a continuidade operacional dos sistemas. Realizei a configuração e instalação de impressoras, periféricos e dispositivos, reduzindo significativamente o tempo de inatividade dos usuários. Executei manutenções preventivas e corretivas em computadores e equipamentos, aumentando sua vida útil e minimizando falhas recorrentes. Também conduzi troubleshooting avançado em sistemas internos, elevando a produtividade das equipes e a confiabilidade dos ambientes. Fui responsável pela criação, gestão e controle de acessos de usuários, fortalecendo a segurança da informação e a conformidade com políticas internas, além de contribuir diretamente para a estabilidade e performance da infraestrutura de TI.",
    icon: BriefcaseBusiness,
  },
  {
    date: "Mar 2025 - Jan 2026",
    role: "Full-Stack Developer",
    company: "Conecta.se",
    desc: "Atuei no desenvolvimento de aplicações web modernas e escaláveis, utilizando TypeScript, Next.js, Tailwind CSS e PostgreSQL para entregar soluções de alta performance e confiabilidade. Liderei o desenvolvimento end-to-end do site do Plano de Saúde Servir, desde a concepção até o deploy em produção, garantindo responsividade, acessibilidade e uma excelente experiência do usuário. Implementei um sistema completo de credenciamento com foco em segurança, integridade de dados e uma interface moderna orientada à experiência do usuário. Também desenvolvi e integrei APIs RESTful seguras e performáticas, assegurando escalabilidade e robustez do sistema. Participei ativamente do discovery de produto e da definição de requisitos, traduzindo demandas de negócio em soluções técnicas eficientes, além de atuar em ambiente ágil (Scrum), contribuindo com code reviews, sprints e melhorias contínuas em colaboração com equipes multidisciplinares.",
    icon: Rocket,
  },
  {
    date: "Nov 2024 - Fev 2025",
    role: "Full-Stack Developer",
    company: "Hust App",
    desc: "Desempenhei papel fundamental no desenvolvimento de um CRM customizado, atuando de forma fullstack com JavaScript, TypeScript e MySQL para construir soluções robustas e alinhadas às necessidades do negócio. Implementei funcionalidades críticas e fluxos personalizados que aumentaram significativamente a produtividade da equipe e otimizaram operações internas. Também desenvolvi pipelines automatizados de mensagens e dados utilizando n8n, reduzindo intervenções manuais e elevando a eficiência operacional. Participei ativamente do planejamento de sprints, code reviews e processos de integração contínua, fortalecendo as boas práticas de desenvolvimento ágil. Mantive foco constante na entrega de código limpo, escalável e de fácil manutenção, garantindo aderência aos requisitos, cumprimento de prazos e uma experiência de usuário consistente.",
    icon: Layers3,
  },
];

const strengths = [
  "Transformo requisitos soltos em entregas claras, com escopo, arquitetura e experiência de uso.",
  "Tenho repertório em SaaS, saúde, educação, CRM, automações e integrações entre sistemas.",
  "Consigo atuar no frontend, backend, banco, deploy e sustentação, mantendo comunicação simples com o negócio.",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="relative overflow-hidden bg-white py-24 sm:py-32" ref={ref}>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#EEF2FF] to-white" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <span className="tag-pill mb-4">Sobre mim</span>
            <h2 className="text-4xl font-black leading-tight tracking-normal text-[#15162B] sm:text-5xl">
              Um desenvolvedor que entende o problema antes de abrir o editor.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.55 }}
            className="mt-6 space-y-5 text-[15px] leading-8 text-[#4A4A6A]"
          >
            <p>
              Sou Lucas Amaral de Freitas, desenvolvedor Full-Stack de Palmas - TO. Minha base vem da Engenharia
              de Software na ULBRA e da prática em projetos reais, onde precisei pensar em produto, arquitetura,
              desempenho, manutenção e experiência do usuário ao mesmo tempo.
            </p>
            <p>
              Gosto de construir sistemas que saem do discurso e resolvem operação: portais institucionais,
              plataformas SaaS, CRMs, painéis administrativos, APIs, autenticação, bancos relacionais e automações
              que conectam ferramentas do dia a dia.
            </p>
            <p>
              Para recrutadores e equipes técnicas, meu diferencial é combinar autonomia com boa comunicação: consigo
              receber uma demanda, quebrar em etapas, escolher uma solução viável, implementar com qualidade e explicar
              o caminho sem complicar.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.22, duration: 0.55 }}
            className="mt-8 grid gap-3"
          >
            {strengths.map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-[#E7E8F2] bg-[#F8F9FB] p-4">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#10B981]" size={18} />
                <p className="text-sm leading-6 text-[#4A4A6A]">{item}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.32, duration: 0.55 }}
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <div className="rounded-2xl border border-[#E7E8F2] bg-white p-5 shadow-sm">
              <GraduationCap className="mb-3 text-[#5B50D9]" size={22} />
              <h3 className="text-sm font-black text-[#15162B]">Engenharia de Software</h3>
              <p className="mt-1 text-xs leading-5 text-[#777895]">ULBRA Palmas - 2022 a 2026 (previsão)</p>
            </div>
            <div className="rounded-2xl border border-[#E7E8F2] bg-white p-5 shadow-sm">
              <BookOpen className="mb-3 text-[#3B82F6]" size={22} />
              <h3 className="text-sm font-black text-[#15162B]">Perfil em evolução constante</h3>
              <p className="mt-1 text-xs leading-5 text-[#777895]">Clean code, arquitetura, APIs, cloud, UX e IA aplicada.</p>
            </div>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.42, duration: 0.55 }}
            className="mt-4 overflow-hidden rounded-2xl border border-[#E7E8F2] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#BFC6F6] hover:shadow-xl hover:shadow-[#7C6FF7]/10"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2FF]">
              <Image
                src="/petmatch-presentation.jpeg"
                alt="Lucas Amaral apresentando o projeto PetMatch desenvolvido em equipe"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover object-[50%_42%] transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,22,43,0)_45%,rgba(21,22,43,0.74)_100%)]" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-black uppercase text-[#5B50D9] shadow-sm backdrop-blur">
                  <Presentation size={13} />
                  Projeto acadêmico aplicado
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-[#15162B]">PetMatch</h3>
                  <p className="mt-1 text-xs font-bold text-[#5B50D9]">Apresentação de produto desenvolvido em equipe</p>
                </div>
                <span className="rounded-full border border-[#E7E8F2] bg-[#F8F9FB] px-3 py-1 text-[11px] font-bold text-[#777895]">
                  ULBRA
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#4A4A6A]">
                Solução pensada para aproximar pets de novos tutores, unindo descoberta, filtragem por perfil e uma
                experiência mobile simples. A apresentação reforça minha vivência em colaboração, prototipação,
                comunicação de produto e defesa técnica de soluções.
              </p>
            </div>
          </motion.article>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.55 }}
            className="mb-8"
          >
            <span className="tag-pill mb-4">Experiência</span>
            <h3 className="text-2xl font-black text-[#15162B]">Jornada profissional</h3>
            <p className="mt-2 text-sm leading-6 text-[#777895]">
              Experiências que mostram capacidade de adaptação, entrega prática e contato com ambientes reais.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-[#7C6FF7] via-[#3B82F6] to-transparent" />
            <div className="space-y-5">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.company}
                    initial={{ opacity: 0, x: 24 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.18 + index * 0.08, duration: 0.55 }}
                    className="relative ml-14 rounded-2xl border border-[#E7E8F2] bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#BFC6F6] hover:shadow-xl hover:shadow-[#7C6FF7]/10"
                  >
                    <div className="absolute -left-[3.25rem] top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DDE1F5] bg-white shadow-sm">
                      <Icon size={20} className="text-[#5B50D9]" />
                    </div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="text-base font-black text-[#15162B]">{item.role}</h4>
                        <p className="text-sm font-bold text-[#5B50D9]">{item.company}</p>
                      </div>
                      <span className="rounded-full border border-[#E7E8F2] bg-[#F8F9FB] px-3 py-1 text-[11px] font-bold text-[#777895]">
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[#4A4A6A]">{item.desc}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
