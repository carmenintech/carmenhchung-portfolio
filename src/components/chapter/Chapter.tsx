import type { Chapter as ChapterData } from "@/content/chapters";

/**
 * A full-bleed chapter. Chapters alternate: even ones (0, 2) run dark with
 * the numeral bleeding off the top left and the copy to the right; odd ones
 * (1) invert the colour and the corner, with the copy to the left. The
 * numeral is decorative and aria-hidden — the heading carries the meaning —
 * and is clipped by the section, so only the part that falls inside it shows.
 *
 * The aside ("Don’t be fooled, kids.") ends the last paragraph. The mockups
 * set it differently per breakpoint: inline after the sentence on desktop,
 * on its own line after a blank one on mobile. The two <br>s carry that, and
 * are simply hidden on desktop (see .chapter-br in globals.css).
 */
export function Chapter({ data, index }: { data: ChapterData; index: number }) {
  const dark = index % 2 === 0;
  const last = data.paragraphs.length - 1;

  return (
    <section
      className="chapter"
      data-tone={dark ? "dark" : "light"}
      data-numeral={dark ? "left" : "right"}
    >
      <div className="chapter-numeral" aria-hidden>
        {data.number}
      </div>
      <div className="chapter-rule" aria-hidden />

      <div className="chapter-body">
        <h2 id={data.id} className="chapter-title">
          {data.title}
        </h2>

        <div className="chapter-copy">
          {data.paragraphs.map((p, i) => (
            <p key={i}>
              {p}
              {i === last && data.aside && (
                <>
                  {" "}
                  <br className="chapter-br" />
                  <em className="chapter-aside">
                    <br className="chapter-br" />
                    {data.aside}
                  </em>
                </>
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
