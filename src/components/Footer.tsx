import Link from "next/link";

const GH = "https://github.com/toonittmedia/fanimate";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Link href="/" className="brand" aria-label="Fanimate home">
            <img src="/brand/fanimate-lockup-dark.svg" alt="" width={152} height={30} />
          </Link>
          <p className="fine">
            Free software under the MIT or Apache 2.0 licence, at your choice. Started by Toonitt Media and made in the
            open by everyone who joins in.
          </p>
        </div>
        <nav aria-label="Get Fanimate" className="footer-col">
          <h2>Get it</h2>
          <Link href="/#download">Download</Link>
          <Link href="/install">Install help</Link>
          <Link href="/whats-new">What&apos;s new</Link>
        </nav>
        <nav aria-label="Learn" className="footer-col">
          <h2>Learn</h2>
          <a href={`${GH}/tree/main/docs`}>Documentation</a>
          <Link href="/assistant">Assistant</Link>
          <a href={`${GH}/issues/new/choose`}>Report a bug</a>
        </nav>
        <nav aria-label="Community" className="footer-col">
          <h2>Join in</h2>
          <a href={GH}>Source code</a>
          <a href={`${GH}/blob/main/CONTRIBUTING.md`}>Contribute</a>
          <a href={`${GH}/blob/main/CODE_OF_CONDUCT.md`}>Code of conduct</a>
        </nav>
      </div>
      <div className="wrap footer-base">
        <span>Free to animate.</span>
        <span className="fine">
          Moho, Adobe Animate and Toon Boom Harmony belong to their owners and are named only to describe what Fanimate
          opens.
        </span>
      </div>
    </footer>
  );
}
