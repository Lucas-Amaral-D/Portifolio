"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, Bot, Bug, CloudCog, Globe2, Network, Rocket } from "lucide-react";
import { useRef } from "react";

const services = [
  {
    icon: Rocket,
    name: "Sistemas SaaS",
    tagline: "Do MVP ao produto em produção",
    description: "Arquitetura, banco, autenticação, dashboards, painel administrativo e deploy para plataformas escaláveis.",
    features: ["Multiusuário", "OAuth + JWT", "Dashboards", "Deploy automatizado"],
    color: "#7C6FF7",
  },
  {
    icon: Globe2,
    name: "Sites profissionais",
    tagline: "Presença digital com performance",
    description: "Sites institucionais, portais e landing pages com Next.js, responsividade, SEO técnico e foco em conversão.",
    features: ["Next.js + SEO", "Design responsivo", "Core Web Vitals", "Conteúdo claro"],
    color: "#3B82F6",
  },
  {
    icon: Bot,
    name: "Automações",
    tagline: "Operação com menos retrabalho",
    description: "Workflows com n8n, integrações entre ferramentas e rotinas automáticas para economizar tempo da equipe.",
    features: ["n8n", "Webhooks", "Notificações", "Relatórios"],
    color: "#10B981",
  },
  {
    icon: Bug,
    name: "Correções e melhorias",
    tagline: "Sistemas mais estáveis",
    description: "Correção de bugs, refatoração, melhoria de queries, ajustes de UI e organização de código legado.",
    features: ["Bug fixes", "Refatoração", "Code review", "Performance"],
    color: "#F59E0B",
  },
  {
    icon: Network,
    name: "APIs e integrações",
    tagline: "Sistemas conversando direito",
    description: "APIs RESTful, webhooks, integrações com CRMs, pagamentos, e-mail, SMS e serviços externos.",
    features: ["REST API", "Webhooks", "Swagger", "Testes"],
    color: "#EC4899",
  },
  {
    icon: CloudCog,
    name: "Consultoria técnica",
    tagline: "Decisões mais seguras",
    description: "Apoio em arquitetura, escolha de stack, planejamento técnico, revisão de código e evolução de produto.",
    features: ["Arquitetura", "Stack review", "Mentoria", "Roadmap técnico"],
    color: "#6366F1",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="servicos" className="relative overflow-hidden bg-[#F8F9FB] py-24 sm:py-32" ref={ref}>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="tag-pill mb-4">Serviços</span>
          <h2 className="text-4xl font-black leading-tight tracking-normal text-[#15162B] sm:text-5xl">
            Onde posso gerar valor desde a primeira sprint.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4A4A6A]">
            Para empresas, startups e times que precisam tirar uma ideia do papel, evoluir um sistema existente ou automatizar processos.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.name}
                initial={{ opacity: 0, y: 34 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.08 + index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl border border-[#E7E8F2] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#15162B]/8"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${service.color}16`, color: service.color }}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-black text-[#15162B]">{service.name}</h3>
                <p className="mt-1 text-xs font-bold" style={{ color: service.color }}>{service.tagline}</p>
                <p className="mt-4 text-sm leading-7 text-[#4A4A6A]">{service.description}</p>
                <ul className="mt-5 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-xs font-medium text-[#4A4A6A]">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: service.color }} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/5563984516123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-all group-hover:text-white"
                  style={{ borderColor: `${service.color}30`, color: service.color, backgroundColor: `${service.color}10` }}
                >
                  Conversar sobre isso
                  <ArrowRight size={15} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
