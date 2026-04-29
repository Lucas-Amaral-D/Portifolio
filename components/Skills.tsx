"use client";

import { motion, useInView } from "framer-motion";
import { Cloud, Code2, Database, GitBranch, Languages, ShieldCheck } from "lucide-react";
import { useRef } from "react";

const skillGroups = [
  {
    label: "Frontend & Mobile",
    icon: Code2,
    color: "#7C6FF7",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Vue.js", "HTML5", "CSS3", "PWA", "FlutterFlow"],
  },
  {
    label: "Backend & APIs",
    icon: ShieldCheck,
    color: "#3B82F6",
    skills: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "OAuth 2.0", "JWT", "Microsserviços", "Python"],
  },
  {
    label: "Dados",
    icon: Database,
    color: "#10B981",
    skills: ["PostgreSQL", "MySQL", "Redis", "Supabase", "SQL", "Modelagem relacional"],
  },
  {
    label: "DevOps & Cloud",
    icon: Cloud,
    color: "#F59E0B",
    skills: ["Docker", "Nginx", "Vercel", "Git", "GitHub", "CI/CD", "AWS Lambda", "n8n"],
  },
  {
    label: "Linguagens",
    icon: GitBranch,
    color: "#EF4444",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "Go", "Dart", "Lua"],
  },
  {
    label: "Processo",
    icon: Languages,
    color: "#8B5CF6",
    skills: ["Scrum", "Kanban", "Code Review", "Clean Code", "Documentação", "UX thinking", "Comunicação"],
  },
];

const highlights = [
  { label: "Autenticação", detail: "OAuth, JWT e fluxo seguro" },
  { label: "Arquitetura", detail: "APIs, camadas e deploy" },
  { label: "Integrações", detail: "n8n, webhooks e serviços externos" },
  { label: "Performance", detail: "UI leve, caching e boas queries" },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="habilidades" className="relative overflow-hidden bg-white py-24 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="tag-pill mb-4">Habilidades</span>
          <h2 className="text-4xl font-black leading-tight tracking-normal text-[#15162B] sm:text-5xl">
            Stack completo para construir, integrar e manter produtos.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4A4A6A]">
            Repertório prático em frontend, backend, dados, automação e deploy, com foco em soluções que possam ser mantidas por equipes reais.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl border border-[#E7E8F2] bg-[#F8F9FB] p-5 text-center">
              <strong className="block text-sm font-black text-[#15162B]">{item.label}</strong>
              <span className="mt-2 block text-xs leading-5 text-[#777895]">{item.detail}</span>
            </div>
          ))}
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.18 + index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[#E7E8F2] bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#BFC6F6] hover:shadow-xl hover:shadow-[#7C6FF7]/10"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${group.color}16`, color: group.color }}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-sm font-black text-[#15162B]">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="code-text rounded-lg border px-2.5 py-1 text-[10px] font-semibold transition-transform hover:-translate-y-0.5"
                      style={{ backgroundColor: `${group.color}0F`, borderColor: `${group.color}24`, color: group.color }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.55 }}
          className="mt-10 grid gap-4 rounded-2xl border border-[#E7E8F2] bg-[#F8F9FB] p-6 sm:grid-cols-[1fr_auto]"
        >
          <div>
            <h3 className="text-sm font-black text-[#15162B]">Idiomas</h3>
            <p className="mt-1 text-xs leading-5 text-[#777895]">Português nativo e inglês intermediário para leitura técnica, documentação e comunicação profissional.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#15162B] shadow-sm">Português - Nativo</span>
            <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#15162B] shadow-sm">Inglês - Intermediário</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
