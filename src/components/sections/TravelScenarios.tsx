"use client";

import { motion } from "motion/react";
import { Bell, Siren, Lightbulb, ClipboardCheck } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";

const copy = {
  pt: {
    title: "O que costuma dar errado quando a casa fica vazia",
    subtitle:
      "Não é falta de câmera — é câmera que não avisa, alarme que ninguém testou, luz que fica sempre apagada e ninguém de confiança checando nada enquanto você está fora.",
    items: [
      {
        icon: Bell,
        title: "Câmera com aviso no celular",
        pain: "A gravação existe, mas só alguém vê depois que o estrago já aconteceu.",
        fix: "Notificação em tempo real de movimento — você vê na hora, de onde estiver.",
      },
      {
        icon: Siren,
        title: "Alarme monitorado de verdade",
        pain: "Alarme que dispara e ninguém atende, porque ninguém contratou o monitoramento.",
        fix: "Central monitorada 24h, com acionamento e aviso imediato.",
      },
      {
        icon: Lightbulb,
        title: "Automação de presença",
        pain: "Casa toda apagada todo santo dia é o maior aviso de 'não tem ninguém aqui'.",
        fix: "Luzes e som programados para simular rotina normal, mesmo com a casa vazia.",
      },
      {
        icon: ClipboardCheck,
        title: "Revisão antes de sair",
        pain: "Equipamento instalado há anos, nunca testado, falhando bem na hora que precisa.",
        fix: "Checagem completa dos equipamentos antes da viagem — sem surpresas na volta.",
      },
    ],
  },
  en: {
    title: "What usually goes wrong when a home sits empty",
    subtitle:
      "It's rarely a missing camera — it's a camera that doesn't alert, an alarm no one tested, lights always off, and nobody trustworthy checking in while you're away.",
    items: [
      {
        icon: Bell,
        title: "Cameras that alert your phone",
        pain: "The footage exists, but someone only sees it after the damage is done.",
        fix: "Real-time motion alerts — you see it instantly, wherever you are.",
      },
      {
        icon: Siren,
        title: "A monitored alarm, for real",
        pain: "The alarm goes off and no one responds, because no one set up monitoring.",
        fix: "24h monitored central station, with immediate response and alert.",
      },
      {
        icon: Lightbulb,
        title: "Presence automation",
        pain: "A house that's dark every single day is the clearest sign nobody's home.",
        fix: "Lights and sound scheduled to mimic a normal routine, even while empty.",
      },
      {
        icon: ClipboardCheck,
        title: "A check-up before you leave",
        pain: "Equipment installed years ago, never tested, failing exactly when it matters.",
        fix: "A full equipment check before your trip — no surprises when you're back.",
      },
    ],
  },
} as const;

export default function TravelScenarios() {
  const { locale } = useLanguage();
  const t = copy[locale] ?? copy.pt;

  return (
    <section className="py-20 bg-slate-900/50" aria-label="Riscos e soluções">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-14 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.title}</h2>
          <p className="text-slate-400 text-lg leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {t.items.map(({ icon: Icon, title, pain, fix }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6"
            >
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-3">{pain}</p>
              <p className="text-cyan-300/90 text-sm leading-relaxed font-medium">{fix}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
