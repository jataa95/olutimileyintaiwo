import Link from "next/link";
import { site } from "@/content/site";

export function Header({ current }: { current?: "paintings" | "about" | "enquire" }) {
  const is = (k: typeof current) => (current === k ? "page" : undefined);
  return (
    <header className="header">
      <Link href="/" className="header-name">{site.name}</Link>
      <nav aria-label="Main">
        <Link href="/paintings" aria-current={is("paintings")}>Paintings</Link>
        <Link href="/about" aria-current={is("about")}>About</Link>
        <Link href="/enquire" aria-current={is("enquire")}>Enquire</Link>
      </nav>
    </header>
  );
}
