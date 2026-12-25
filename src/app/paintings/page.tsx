import type { Metadata } from "next";
import { Catalogue } from "@/components/Catalogue";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Paintings",
  description: "Every painting by Olutimileyin Taiwo from 2023 to now, with sizes, years and the artist's own words.",
  alternates: { canonical: "/paintings" },
};

export default function PaintingsPage() {
  return (
    <>
      <Header current="paintings" />
      <main id="main" className="page">
        <h1>Paintings</h1>
        <p className="lede">All acrylic on canvas. Open one to read about it and see its real size on a wall.</p>
        <Catalogue />
      </main>
      <Footer />
    </>
  );
}
