"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";

const copy = {
  pt: {
    eyebrow: "Checklist rápido",
    title: "5 coisas pra checar antes de fechar a porta",
    items: [
      "As câmeras externas enxergam porta, portão e janelas de acesso fácil?",
      "O alarme está de fato monitorado — ou só faz barulho?",
      "Alguém de confiança vai dar uma olhada na casa, mesmo que de longe?",
      "As entregas programadas foram pausadas ou redirecionadas?",
      "Luzes e som têm algum tipo de automação, ou ficam sempre apagados?",
    ],
    footer: "Se marcou \"não\" em algum item, a gente resolve antes de você viajar.",
  },
  en: {
    eyebrow: "Quick checklist",
    title: "5 things to check before you lock the door",
    items: [
      "Do outdoor cameras actually cover the door, gate and easy-access windows?",
      "Is the alarm actually monitored — or does it just make noise?",
      "Does someone you trust check on the place, even remotely?",
      "Have scheduled deliveries been paused or rerouted?",
      "Do lights and sound have any automation, or do they just stay off?",
    ],
    footer: "If you answered \"no\" to any of these, we fix it before you leave.",
  },
} as const;

export default function TravelChecklist() {
  const { locale } = useLanguage();
  const t = copy[locale] ?? copy.pt;

  return (
    <section className="py-20 bg-slate-950" aria-label="Checklist">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mx-auto">
          <motion.p
            className="text-cyan-400 text-sm font-medium tracking-wide uppercase mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t.eyebrow}
          </motion.p>

          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-8"
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            {t.title}
          </motion.h2>

          <ul className="flex flex-col gap-4 mb-8">
            {t.items.map((item, i) => (
              <motion.li
                key={item}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <span className="shrink-0 w-6 h-6 rounded-full border border-cyan-500/40 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                </span>
                <span className="text-slate-300 leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.p
            className="text-slate-500 text-sm border-t border-slate-800 pt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t.footer}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
