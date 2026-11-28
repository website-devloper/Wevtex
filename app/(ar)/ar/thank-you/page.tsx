import type { Metadata } from "next";
import { ThankYouClient } from "@/components/wevtex/ThankYouClient";

export const metadata: Metadata = {
  title: "شكراً",
  description: "شكراً لتواصلك مع Wevtex — سنعود إليك خلال ساعات قليلة.",
  robots: { index: false, follow: false },
};

export default function ArabicThankYouPage() {
  return <ThankYouClient />;
}
