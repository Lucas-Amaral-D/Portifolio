"use client";

import { motion, useInView } from "framer-motion";
import { Activity, ArrowRight, Brain, CheckCircle2, GraduationCap, Workflow } from "lucide-react";
import { useRef } from "react";

const projects = [
  {
    name: "Synapsea",
    subtitle: "SaaS para clínicas de autismo (TEA)",
    description:
      "Plataforma para gestão clínica com prontuários eletrônicos, planos terapêuticos, autenticação segura e base preparada para operação multiusuário.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "OAuth", "Tailwind"],
    type: "SaaS de Saúde",
    impact: "Mostra capacidade de construir produto complexo, sensível e orientado a dados.",
    icon: Brain,
    color: "#7C6FF7",
    featured: true,
  },
  {
    name: "Edukids",
    subtitle: "Gestão educacional com IA",
    description:
      "Sistema educacional com IA integrada para correção, feedback personalizado, gestão de usuários e visão administrativa para professores e instituições.",
    tech: ["React", "TypeScript", "PostgreSQL", "Gemini API"],
    type: "EdTech + IA",
    impact: "Aplica inteligência artificial em fluxos reais de aprendizagem e operação.",
    icon: GraduationCap,
    color: "#3B82F6",
    featured: false,
  },
  {
    name: "Plano de Saúde Servir",
    subtitle: "Portal institucional e credenciamento",
    description:
      "Portal responsivo para plano de saúde, com experiência moderna, conteúdo institucional, fluxo de credenciamento e foco em performance.",
    tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "REST API"],
    type: "Produto de Saúde",
    impact: "Entrega de interface pública com preocupação em confiança, acessibilidade e conversão.",
    icon: Activity,
    color: "#10B981",
    featured: false,
  },
  {
    name: "CRM Customizado",
    subtitle: "Automação e operação comercial",
    description:
      "CRM sob medida com pipelines, integrações via n8n, organização de dados e automações para reduzir tarefas manuais em processos internos.",
    tech: ["TypeScript", "JavaScript", "MySQL", "n8n", "APIs"],
    type: "CRM + Automação",
    impact: "Resolve gargalos operacionais e aproxima tecnologia do resultado do negócio.",
    icon: Workflow,
    color: "#F59E0B",
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projetos" className="relative overflow-hidden bg-[#F8F9FB] py-24 sm:py-32" ref={ref}>
      <div className="absolute inset-0 project-grid opacity-80" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="tag-pill mb-4">Portfólio</span>
            <h2 className="text-4xl font-black leading-tight tracking-normal text-[#15162B] sm:text-5xl">
              Projetos com contexto, stack e impacto de negócio.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#4A4A6A]">
            Uma seleção pensada para recrutadores verem versatilidade: produto, backend, frontend, dados, automação e IA aplicada.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 34 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.08 + index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#15162B]/8 ${
                  project.featured ? "border-[#BFC6F6]" : "border-[#E7E8F2]"
                }`}
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" style={{ backgroundColor: project.color }} />
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${project.color}16`, color: project.color }}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-[#777895]">{project.type}</p>
                      <h3 className="mt-1 text-xl font-black text-[#15162B]">{project.name}</h3>
                    </div>
                  </div>
                  {project.featured && (
                    <span className="rounded-full bg-[#15162B] px-3 py-1 text-[10px] font-black uppercase text-white">Destaque</span>
                  )}
                </div>

                <p className="text-sm font-bold" style={{ color: project.color }}>{project.subtitle}</p>
                <p className="mt-3 text-sm leading-7 text-[#4A4A6A]">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="code-text rounded-lg border px-2.5 py-1 text-[10px] font-semibold" style={{ borderColor: `${project.color}28`, color: project.color, backgroundColor: `${project.color}0F` }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-3 rounded-xl border border-[#E7E8F2] bg-[#F8F9FB] p-4">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#10B981]" size={17} />
                  <p className="text-xs font-medium leading-6 text-[#4A4A6A]">{project.impact}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.55 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="https://github.com/Lucas-Amaral-D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDE1F5] bg-white px-6 py-3.5 text-sm font-bold text-[#15162B] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7C6FF7] hover:text-[#5B50D9]"
          >
            Ver mais no GitHub
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
