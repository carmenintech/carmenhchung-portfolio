export type Chapter = {
  /** Anchor the nav points at, where there is one. */
  id?: string;
  number: string;
  title: string;
  paragraphs: string[];
  /** A closing clause set in italic accent on the end of the last paragraph
   *  ("Don’t be fooled, kids."). Inline after the sentence on desktop; on
   *  its own line, after a blank one, on mobile. */
  aside?: string;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "about",
    number: "01",
    title: "Corporate Lawyer",
    paragraphs: [
      "Before tech, I spent seven years as a corporate lawyer, which is a pretty long time to be paid for reading at speed and arguing at length.",
      "I graduated with a Bachelor of Arts/Bachelor of Laws from the University of New South Wales. With Honours, mind you - it was honestly the least I could do for my family if I wasn’t going to be a doctor.",
      "Law was my first love.",
      "Law was where I learned to pick an argument apart word by word, and find the flaws in the gaps between them.",
      "Law was where I learned to find the wayward, lost needle of a sentence in the paper stack that nobody gave a second glance, and sharpen it into something that would win not only the battle, but the war.",
      "It’s also where I learned that sleeping under your desk is as uncomfortable as it looks, no matter what you see on the TV show Suits.",
    ],
    aside: "Don’t be fooled, kids.",
  },
  {
    number: "02",
    title: "Software Engineer",
    paragraphs: [
      "My mother wasn’t thrilled with my pivot. In retrospect, it made sense given that she had never seen a TED talk and probably thought Y Combinator was some sort of air fryer.",
      "Luckily for our relationship, I was awarded a scholarship to study software engineering at Coder Academy in Sydney, Australia. So I packed up my bags, returned home to Sydney, and completed my studies with a Distinction result.",
      "For free.",
      "Nothing aggravates an Asian parent more than when you excel at something they never wanted you to do in the first place.",
      "Post-studies, I worked as a full stack Software Engineer for three years in fintech and legal tech.",
      "I oscillated between godlike command of every 1 and 0 on the machine, to being reduced to the latter whenever Stack Overflow went down, something that was not captured at all on the TV show Silicon Valley.",
    ],
    aside: "Don’t be fooled, kids.",
  },
  {
    id: "work",
    number: "03",
    title: "Product Manager",
    paragraphs: [
      "Nothing lit me up like building software - but I became increasingly curious about the why behind the what. So, in search of an answer, I did what any reasonable person would do: apply for a role that I had no business going for.",
      "Luckily for me, Head of Talent Acquisition at Linktree, Mitch King, saw my potential: “A lawyer who became a software engineer who wants to move into product. I’m more interested than I am confused.” Which was fortunate, because my mother was definitely the latter (“ANOTHER career change?!”).",
      "I began my PM career at Linktree when there were only around 60 people. By the time I left, it had exploded from a startup to a unicorn with over 250 colleagues, 1+ billion monthly visitors, and 28+ million creators. I worked across a variety of areas of the business: core product, analytics, marketing, and growth, but nothing beat working directly with the CEO, Alex Z, on building a brand new, greenfield initiative from scratch as part of their long term consumer strategy.",
      "I then worked at two startups, leaning more heavily into managing functions beyond just product (including leading design, marketing, growth and sales), and building out a product growth playbook.",
    ],
  },
];
