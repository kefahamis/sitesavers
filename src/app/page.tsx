"use client";

import { Hero } from "@/features/home/hero";
import { Events, Figures, MembersRail, News } from "@/features/home/sections-bottom";
import { Process, ResourcesCarousel, Team, Voices } from "@/features/home/sections-middle";
import { About, FeatureCards, Pledge, Programmes } from "@/features/home/sections-top";
import { WhyJoin } from "@/features/home/why-join";

/**
 * The homepage follows the Donatix "Home Two" layout section for section,
 * filled with KBDN content and drawn entirely from the KBDN token layer.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureCards />
      <About />
      <Programmes />
      <Pledge />
      <Process />
      <Voices />
      <Team />
      <ResourcesCarousel />
      <WhyJoin />
      <Figures />
      <Events />
      <News />
      <MembersRail />
    </>
  );
}
