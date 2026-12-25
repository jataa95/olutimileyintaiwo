import Link from "next/link";
import { site } from "@/content/site";

export function Footer({ invite = true }: { invite?: boolean }) {
  return (
    <footer className="footer">
      <div className="blocks" aria-hidden="true" />
      <div className="footer-wall">
        {invite && (
          <div className="footer-invite">
            <h2>Bring one home.</h2>
            <div>
              <p>Ask about a painting and Olutimileyin will reply on Instagram with price, availability and shipping.</p>
              <Link className="button" href="/enquire">Ask about a painting</Link>
            </div>
          </div>
        )}
      </div>
      <div className="footer-floor">
        <p>{site.name}<br />{site.place}</p>
        <ul>
          <li><a href={site.instagram}>Instagram</a></li>
          <li><a href={site.threads}>Threads</a></li>
          <li><Link href="/paintings">Paintings</Link></li>
          <li><Link href="/about">About</Link></li>
        </ul>
        <p className="footer-note">All paintings and images belong to the artist. Please ask before using them.</p>
      </div>
    </footer>
  );
}
