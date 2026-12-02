import { Nav } from "@/components/nav/Nav";

/**
 * The two mockups (desktop and mobile) lay the hero out differently: desktop
 * puts the name, rule and subheading in a flex item beside the portrait,
 * mobile nests them under the image inside its wrapper. One instance of each
 * element serves both. The figure comes first in the document; on desktop
 * the text block takes `order: -1` to sit to its left, in a row that wraps in
 * reverse (as the mockup's does) so that if the two ever stop fitting side by
 * side the portrait ends up on top. Below 768px it's a plain stack.
 *
 * The width and height on the <img> are its intrinsic size (the mockups rely
 * on aspect ratio alone), so the space is reserved before it decodes.
 */
export function Hero() {
  return (
    <header id="home" className="hero">
      <Nav current="home" />

      <div className="hero-row">
        <div className="hero-figure">
          <picture>
            <source srcSet="/hero-strips.webp" type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-strips.png"
              width={868}
              height={1902}
              alt="Portrait of a woman in a black suit, sliced into vertical strips"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        <div className="hero-text">
          <h1 className="hero-name">
            Carmen
            <br />
            Chung
          </h1>
          <span className="hero-rule" aria-hidden />
          <p className="hero-sub">The product leader who gets stuff* done</p>
        </div>
      </div>

      <p className="hero-footnote">
        *let’s be honest, this isn’t the word they actually use
      </p>
    </header>
  );
}
