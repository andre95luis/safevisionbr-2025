"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { WHATSAPP_TRAVEL_LINK } from "@/lib/data";
import { useLanguage } from "@/providers/LanguageProvider";

const copy = {
  pt: {
    title: "Fale com a gente antes de fazer a mala.",
    body: "Avaliação sem compromisso, com retorno ágil da equipe técnica. Se der pra instalar antes da sua viagem, a gente te diz na hora.",
    cta: "Falar no WhatsApp agora",
  },
  en: {
    title: "Talk to us before you pack your bags.",
    body: "No-commitment assessment, fast reply from our technical team. If we can install before your trip, we'll tell you right away.",
    cta: "Chat on WhatsApp now",
  },
} as const;

export default function TravelCta() {
  const { locale } = useLanguage();
  const t = copy[locale] ?? copy.pt;

  return (
    <section className="py-20 bg-slate-900/50" aria-label="Contato">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-2xl mx-auto text-center rounded-3xl border border-slate-800 bg-slate-950/60 p-10 md:p-14"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.title}</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">{t.body}</p>
          <a
            href={WHATSAPP_TRAVEL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-2xl font-semibold transition-colors"
          >
            {t.cta}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
