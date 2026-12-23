import type { ReactNode } from 'react';

type Props = {
  /** A still under /public, dimmed behind the words. */
  img: string;
  eyebrow: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  /** Buttons under the words. */
  children?: ReactNode;
  /** Small credit for the picture, bottom right. */
  credit?: string;
  /** Where the picture is anchored, for object-position. */
  focus?: string;
};

/** The top of an inner page: one still, dimmed evenly and a little deeper behind the words, like the home page. */
export default function PageHero({ img, eyebrow, title, sub, children, credit, focus = '70% 40%' }: Props) {
  return (
    <section className="page-hero">
      <div className="hero-still" aria-hidden="true">
        <img src={img} alt="" width={1344} height={756} style={{ objectPosition: focus }} data-push fetchPriority="high" />
      </div>
      <div className="page-hero-scrim" aria-hidden="true" />
      <div className="wrap page-hero-body">
        <div className="hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 data-title>{title}</h1>
          {sub ? <p className="sub">{sub}</p> : null}
          {children ? <div className="cta">{children}</div> : null}
        </div>
        {credit ? <p className="credit">{credit}</p> : null}
      </div>
    </section>
  );
}
