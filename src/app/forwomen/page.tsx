import type { Metadata } from "next";
import { WomenRequestPage } from "@/components/forwomen/women-request-page";

export const metadata: Metadata = {
  title: { absolute: "Prenota da Ciro Expo Parrucchieri" },
  description: "Richiedi un appuntamento da Ciro Expo Parrucchieri: compila il modulo e conferma su WhatsApp.",
  manifest: null,
  appleWebApp: null,
  openGraph: {
    title: "Prenota da Ciro Expo Parrucchieri",
    description: "Richiedi il tuo appuntamento in pochi secondi su WhatsApp.",
    images: ["/ciro-expo-women-logo.png"],
  },
};

export default function ForWomenPage() {
  return <WomenRequestPage />;
}
