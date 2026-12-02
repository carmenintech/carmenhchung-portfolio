import type { ReactNode } from "react";

/** A metric inside running copy, set in the gold lining figures. */
const N = ({ children }: { children: ReactNode }) => <strong>{children}</strong>;

export type Pillar = { title: string; body: ReactNode };

export const WORK_LEDE: ReactNode[] = [
  "Over the course of my career, I have worked across the full spectrum of organisations: from small startups, explosively growing scaleups, tech unicorns, and big, global corporations.",
  "I’m known for my sharp product instincts, deep commercial understanding, love of data, and empathetic leadership that people actually want to work with.",
  "Oh, and banter and memes.",
];

export const STATS: { value: ReactNode; label: string; company: string }[] = [
  { value: "0→1M+", label: "Consumers using a new product I launched in  under 5 months", company: "Linktree" },
  { value: "104%", label: "Improvement in activation", company: "Fl0" },
  { value: "88%+", label: "Revenue uplift from new pricing strategy", company: "Sensand" },
  { value: "175", label: "Canvanauts in the group I am proud to lead", company: "Canva" },
];

export const ZERO_TO_ONE = {
  id: "zero-to-one",
  title: "Zero to one.",
  intro: [
    "I do some of my best work where the playbook doesn’t exist yet - where there are a lot of unknowns and very few clear answers.",
    "In a fast-moving environment full of ambiguity, I get hands-on, find the signal in the noise, and deliver high impact results.",
    "From building a greenfield product to diversify the core business, launching a platform from scratch, or fixing a legacy pricing model - I’m not afraid to get stuck in the weeds, down to the very last detail.",
  ],
  pillars: [
    {
      title: "Hands-on",
      body: (
        <>
          From discovery, user interviews, prototypes, all the way through to
          building and launching, plus go-to-market. At Linktree, I led the
          launch of a completely new, greenfield product, resulting in{" "}
          <N>1M+</N> consumers in &lt;5 months and <N>7×</N> retention for those
          users.
        </>
      ),
    },
    {
      title: "Comfortable with ambiguity",
      body: (
        <>
          Helping founders set clear direction when the path isn’t
          obvious. At FL0, I turned the founder’s vision into a product strategy
          that helped launched the platform, driving <N>770%</N> month-on-month growth.
        </>
      ),
    },
    {
      title: "Ruthless prioritisation",
      body: (
        <>
          Doing fewer things, better. At Sensand, I drove <N>4×</N> product
          velocity with no added headcount. After more than 5 years of not launching the product, we launched within <N>6</N> months of me joining.
        </>
      ),
    },
    {
      title: "Leadership beyond product management",
      body: (
        <>
          I am comfortable leading teams in other specialties. At Sensand, I was responsible for
          teams across product, design, growth, sales, and marketing.
        </>
      ),
    },
  ] satisfies Pillar[],
};

export const AT_SCALE = {
  id: "at-scale",
  title: "Strategy at scale.",
  intro: [
    "In larger organisations, the job changes. It’s less about doing everything yourself and more about raising the standard, aligning many moving parts as quickly as possible, and making decisions that hold up at scale.",
    "At Canva, I currently am Head of Product Growth, leading teams that build monetisable initiatives in the core product (including AI), upgrade paths across web and mobile, and billing and payment platforms.",
    "The relentless focus is on all things product growth: driving paid conversion, paid retention, and monthly active users.",
  ],
  pillars: [
    {
      title: "Set the bar",
      body: "I believe in high expectations - combined with high support. Clear success metrics, and honest, specific feedback, so teams know what great looks like and how to get there - and at the same time, deep care for each person and a relentless desire to see them succeed.",
    },
    {
      title: "Set the direction",
      body: "I turn a broad growth mandate ('grow MAU!', 'grow revenue!', 'close deals!') into a clear strategy: knowing what areas we should defend, what areas we should further invest in, and which we shouldn't even bother with - and why.",
    },
    {
      title: "Run experiments & launches at scale",
      body: "I understand the mechanics of experimentation and feature launches at scale: choosing the right success metrics, designing the experiment, reading funnels and cohorts, and rolling out safely.",
    },
    {
      title: "Think in systems",
      body: "Being an ex-software engineer, I think a lot about the whole system, how the pieces of the puzzle fit together, and how it scales, so that a win in one place doesn’t quietly cost us in another. Not just product systems, but platform, operational, and people systems too.",
    },
  ] satisfies Pillar[],
};

export type Testimonial = { quote: string; name: string; role: string; initials: string };

export const FEATURED_TESTIMONIAL: Testimonial = {
  quote:
    "When I first began working with Carmen the experience was akin to getting prescription glasses for the first time. My eyes were literally opened to just how much of a difference a great PM can make. ",
  name: "Hamish Snow",
  role: "Lead Product Designer, Atlassian",
  initials: "HS",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Carmen’s superpowers lie in her deep care for her team, her ability to build domain expertise quickly and her growth mindset. I feel honoured to have had the chance to work with Carmen. I couldn't recommend her highly enough.",
    name: "Alison Hickson",
    role: "Product Leader",
    initials: "AH",
  },
  {
    quote:
      "Carmen is a powerhouse. It’s that simple. Carmen will help you bring product to market like few others can. She will do it with a smile and infectious energy.",
    name: "David Novakovic",
    role: "CTO, CalcTree",
    initials: "DN",
  },
  {
    quote:
      "Carmen is an incredible product leader with unmatched customer empathy and a talent for bringing out the best in her team. She can quickly step into any situation, create a collaborative environment, and set a clear, aligned direction. I highly recommend her for any product leadership role.",
    name: "Megan Voo",
    role: "Senior Product Designer, Lingoda",
    initials: "MV",
  },
  {
    quote:
      "What an incredible experience it was to work alongside Carmen. She is highly driven, passionate, and intelligent, all whilst bringing a high level of empathy to everything she’s involved with. She’s one of those people you’ll remember working with later on in your career when you’ve both moved on to bigger and better. ",
    name: "David Parrelli",
    role: "Senior Software Engineer, Montu",
    initials: "DP",
  },
  {
    quote:
      "I mean, it’s pretty hard to be a Lawyer and it’s hard to be a Software Engineer and it’s hard to be a Product Manager/Leader, but Carmen is all of these things? Not fair really.",
    name: "Mitch King",
    role: "Former Head of Talent Acquisition, Linktree",
    initials: "MK",
  },
  {
    quote:
      "She is outstanding in collecting and interpreting data to identify customer needs and then translating them into features that align with business objectives. She is an inspiration to all other women in tech, a team player and a major asset to any company.",
    name: "Jeanika Jacobs",
    role: "Senior Software Engineer, Linktree",
    initials: "JJ",
  },

];
