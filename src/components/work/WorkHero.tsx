import { Nav } from "@/components/nav/Nav";
import { STATS, WORK_LEDE } from "@/content/work";

export function WorkHero() {
  return (
    <div className="work-wrap">
      <div className="work-top">
        <Nav current="work" />
      </div>

      <header className="work-hero">
        <div className="work-hero-top">
          <div>
            <p className="work-eyebrow">Work</p>
            <h1 className="work-h1">Product x Growth</h1>
            <div className="work-lede">
              {WORK_LEDE.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="work-hero-img">
            <picture>
              <source srcSet="/work-strips.webp" type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work-strips.png"
                width={857}
                height={1832}
                alt="Portrait of Carmen, seated and smiling, in a black suit, sliced into vertical strips"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
        </div>

        <ul className="work-stats">
          {STATS.map((s) => (
            <li key={s.company} className="work-stat">
              <div className="work-stat-n">
                {s.value === "0→1M+" ? (
                  <>
                    0
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 40 16"
                      className="work-stat-arrow"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 8 H38 M30 1 L38 8 L30 15" />
                    </svg>
                    1M+
                  </>
                ) : (
                  s.value
                )}
              </div>
              <p className="work-stat-l">{s.label}</p>
              <p className="work-stat-c">{s.company}</p>
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}
