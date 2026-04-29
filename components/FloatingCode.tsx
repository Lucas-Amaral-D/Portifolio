"use client";

import { motion } from "framer-motion";

const snippets = [
  { text: "type Product = SaaS", left: "6%", top: "22%", delay: 0 },
  { text: "await deploy()", left: "72%", top: "18%", delay: 0.3 },
  { text: "POST /api/leads", left: "80%", top: "44%", delay: 0.8 },
  { text: "const impact = real", left: "12%", top: "70%", delay: 0.5 },
  { text: "SELECT value FROM users", left: "58%", top: "76%", delay: 1.1 },
  { text: "n8n.workflow.run()", left: "36%", top: "12%", delay: 0.2 },
  { text: "JWT.verify(token)", left: "28%", top: "86%", delay: 0.9 },
  { text: "git push production", left: "68%", top: "62%", delay: 0.6 },
];

export default function FloatingCode() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {snippets.map((snippet) => (
        <motion.span
          key={snippet.text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0.04, 0.09, 0.04], y: [0, -18, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: snippet.delay }}
          className="code-text absolute hidden whitespace-nowrap text-xs font-semibold text-[#5B50D9] sm:block"
          style={{ left: snippet.left, top: snippet.top }}
        >
          {snippet.text}
        </motion.span>
      ))}
    </div>
  );
}
