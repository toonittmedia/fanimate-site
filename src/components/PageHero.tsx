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

/**
 * The top of an inner page. On wide screens the still sits to the right so the words never cover the cast,
 * and fades into a soft, dimmed copy of itself behind the words. On phones it sits above the words.
 */
export default function PageHero({ img, eyebrow, title, sub, children, credit, focus = '70% 40%' }: Props) {
  return (
    <section className="page-hero">
      <div className="hero-still" aria-hidden="true">
        <img className="page-hero-blur" src={img} alt="" width={1344} height={756} />
        <img
          className="page-hero-pic"
          src={img}
          alt=""
          width={1344}
          height={756}
          style={{ objectPosition: focus }}
          data-push
          fetchPriority="high"
        />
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
