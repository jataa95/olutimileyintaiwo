import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="page">
        <h1>Nothing hanging here</h1>
        <p className="lede">This page has moved or never existed.</p>
        <Link className="button" href="/paintings">See all paintings</Link>
      </main>
      <Footer invite={false} />
    </>
  );
}
