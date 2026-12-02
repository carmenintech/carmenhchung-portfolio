import type { Pillar } from "@/content/work";

type Props = {
  id: string;
  tone: "dark" | "light";
  title: string;
  intro: string[];
  pillars: Pillar[];
  /** Pins the heading and intro while the pillars scroll past (desktop). */
  sticky?: boolean;
};

export function WorkCase({ id, tone, title, intro, pillars, sticky }: Props) {
  return (
    <section
      id={id}
      className={`work-band work-band--${tone}`}
      aria-labelledby={`${id}-h`}
    >
      <div className="work-wrap">
        <div className="work-case">
          <div className={sticky ? "work-stick" : undefined}>
            <h2 id={`${id}-h`} className="work-h2">
              {title}
            </h2>
            <div className="work-intro">
              {intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="work-pillars" data-sticky={sticky ? "" : undefined}>
            {pillars.map((p) => (
              <div key={p.title} className="work-pillar">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
