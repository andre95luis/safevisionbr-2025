import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TravelHero from "@/components/sections/TravelHero";
import TravelScenarios from "@/components/sections/TravelScenarios";
import TravelChecklist from "@/components/sections/TravelChecklist";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import TravelCta from "@/components/sections/TravelCta";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "Segurança para quem vai viajar",
  description:
    "Vai viajar no fim de ano? Câmeras com aviso no celular, alarme monitorado e automação de presença — instalado antes da sua viagem. Fale com a Safe Vision BR.",
};

export default function ViagemSeguraPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <Header />
      <main>
        <TravelHero />
        <TravelScenarios />
        <TravelChecklist />
        <TestimonialsSection />
        <TravelCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
