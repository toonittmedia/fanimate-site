"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const DOCS = "https://github.com/toonittmedia/fanimate/tree/main/docs";

const LINKS = [
  { href: "/#films", label: "Films" },
  { href: "/#features", label: "Features" },
  { href: "/#community", label: "Community" },
  { href: DOCS, label: "Docs" },
];

export default function Header() {
  const pathname = usePathname();
  // "top": clear over the picture. "hidden": tucked away while you read down. "back": slides in, see-through, when you scroll up.
  const [mode, setMode] = useState<"top" | "hidden" | "back">("top");

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y < 80) setMode("top");
      else if (y > last + 4) setMode("hidden");
      else if (y < last - 4) setMode("back");
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <header className={`site-header is-${mode}`}>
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
