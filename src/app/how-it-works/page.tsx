import type { Metadata } from "next";
import { Faq } from "@/components/home/faq";
import { Guarantee } from "@/components/home/guarantee";
import { HowItWorks } from "@/components/home/how-it-works";

export const metadata: Metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorks />
      <Guarantee />
      <div className="pt-16">
        <Faq />
      </div>
    </>
  );
}
