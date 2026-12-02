import type { Metadata } from "next";
import { preload } from "react-dom";
import { WorkHero } from "@/components/work/WorkHero";
import { WorkCase } from "@/components/work/WorkCase";
import { Testimonials } from "@/components/work/Testimonials";
import { WorkCta } from "@/components/work/WorkCta";
import { Footer } from "@/components/footer/Footer";
import { ZERO_TO_ONE, AT_SCALE } from "@/content/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Product x growth: zero-to-one launches at Linktree and FL0, and strategy at scale as Group Product Lead at Canva.",
};

export default function Work() {
  preload("/work-strips.webp", { as: "image", type: "image/webp" });

  return (
    <>
      <WorkHero />
      <main>
        <WorkCase {...ZERO_TO_ONE} tone="dark" sticky />
        <WorkCase {...AT_SCALE} tone="light" />
        <Testimonials />
        <WorkCta />
      </main>
      <div className="work-wrap work-foot">
        <Footer />
      </div>
    </>
  );
}
