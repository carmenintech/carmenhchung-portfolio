import { preload } from "react-dom";
import { Hero } from "@/components/hero/Hero";
import { Chapter } from "@/components/chapter/Chapter";
import { Closing } from "@/components/closing/Closing";
import { Footer } from "@/components/footer/Footer";
import { CHAPTERS } from "@/content/chapters";

export default function Home() {
  // The hero portrait is the page's LCP element, so it's preloaded rather
  // than left to the <img> tag. Per page, so /work doesn't fetch this one.
  preload("/hero-strips.webp", { as: "image", type: "image/webp" });

  return (
    <>
      <Hero />
      <main>
        {CHAPTERS.map((c, i) => (
          <Chapter key={c.number} data={c} index={i} />
        ))}
        <Closing />
      </main>
      <Footer />
    </>
  );
}
