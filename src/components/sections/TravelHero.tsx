"use client";

import { motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { WHATSAPP_TRAVEL_LINK } from "@/lib/data";
import { useLanguage } from "@/providers/LanguageProvider";

const copy = {
  pt: {
    eyebrow: "Temporada de viagens · dezembro e janeiro",
    title: "Antes de viajar, deixe a casa realmente protegida.",
    body: "Dezembro e janeiro são os meses de maior risco para casas e empresas vazias — menos gente em casa, mais entregas, mais chance de ninguém notar o que não deveria acontecer. A Safe Vision monta câmeras com aviso no celular, alarme monitorado e automação de presença antes de você sair de viagem.",
    cta: "Quero proteger minha casa",
    ctaSub: "Resposta em até 2h, sem compromisso",
  },
  en: {
    eyebrow: "Travel season · December and January",
    title: "Before you travel, make sure your home is actually covered.",
    body: "December and January are the highest-risk months for empty homes and businesses — fewer people around, more deliveries, more chances for something to go unnoticed. Safe Vision sets up cameras with phone alerts, monitored alarms and presence automation before you leave for your trip.",
    cta: "Protect my home now",
    ctaSub: "Reply within 2h, no commitment",
  },
} as const;

export default function TravelHero() {
  const { locale } = useLanguage();
  const t = copy[locale] ?? copy.pt;

  return (
    <section className="relative bg-slate-950 pt-28 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(34,211,238,0.12), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium tracking-wide uppercase mb-5">
            <ShieldCheck className="w-4 h-4" />
            {t.eyebrow}
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            {t.title}
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
            {t.body}
          </p>

          <a
            href={WHATSAPP_TRAVEL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-col gap-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-7 py-4 rounded-2xl font-semibold transition-colors w-fit"
          >
            <span className="flex items-center gap-2">
              {t.cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-slate-900/70 text-xs font-normal">{t.ctaSub}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
