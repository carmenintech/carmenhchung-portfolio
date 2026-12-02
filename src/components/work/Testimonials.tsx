import {
  FEATURED_TESTIMONIAL,
  TESTIMONIALS,
  type Testimonial,
} from "@/content/work";

function Who({ t }: { t: Testimonial }) {
  return (
    <figcaption className="work-who">
      <div className="work-av" aria-hidden="true">
        {t.initials}
      </div>
      <div>
        <p className="work-who-nm">{t.name}</p>
        <p className="work-who-rl">{t.role}</p>
      </div>
    </figcaption>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="work-band work-band--dark"
      aria-labelledby="testimonials-h"
    >
      <div className="work-wrap">
        <p className="work-eyebrow">In their words</p>
        <h2 id="testimonials-h" className="work-h2 work-h2--sec">
          What the people I’ve worked with say.
        </h2>

        <figure className="work-feature">
          <div className="work-feature-mark" aria-hidden="true">
            “
          </div>
          <blockquote>{FEATURED_TESTIMONIAL.quote}</blockquote>
          <Who t={FEATURED_TESTIMONIAL} />
        </figure>

        <div className="work-qgrid">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="work-q">
              <p>“{t.quote}”</p>
              <Who t={t} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
