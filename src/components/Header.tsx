"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const DOCS = "https://github.com/toonittmedia/fanimate/tree/main/docs";

const LINKS = [
  { href: "/#films", label: "Films" },
  { href: "/#features", label: "Features" },
  { href: "/#community", label: "Community" },
  { href: DOCS, label: "Docs" },
];

export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  return (
    <header className={overHero ? "site-header over" : "site-header"}>
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label="Fanimate home">
          <img src="/brand/fanimate-lockup-dark.svg" alt="" width={172} height={34} />
        </Link>
        <nav aria-label="Main" className="site-nav">
          {LINKS.map((l) =>
            l.href.startsWith("http") ? (
              <a key={l.href} href={l.href} className="nav-link">
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className="nav-link">
                {l.label}
              </Link>
            ),
          )}
          <Link href="/#download" className="pill">
            Download
          </Link>
        </nav>
      </div>
    </header>
  );
}
