import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm, EnquiryFromLink } from "@/components/EnquiryForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Enquire",
  description: "Ask Olutimileyin Taiwo about price, availability and shipping for a painting.",
  alternates: { canonical: "/enquire" },
};

export default function EnquirePage() {
  return (
    <>
      <Header current="enquire" />
      <main id="main" className="page">
        <h1>Ask about a painting</h1>
        <p className="lede">Olutimileyin answers on Instagram. Fill this in and your message writes itself, ready to send.</p>
        <Suspense fallback={<EnquiryForm />}><EnquiryFromLink /></Suspense>
      </main>
      <Footer invite={false} />
    </>
  );
}
