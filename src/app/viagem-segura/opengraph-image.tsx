import { buildOgImage, OG_SIZE } from "@/lib/og-image";

export const runtime = "nodejs";
export const alt = "Safe Vision BR — Segurança para quem vai viajar";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return buildOgImage(
    "Vai viajar? Deixe a casa protegida.",
    "Câmeras, alarme monitorado e automação de presença",
  );
}
