import React from "react";
import IMWHero from "./IMWHero";
import StatsBanner from "./StatsBanner";
import ExploreWeek from "./ExploreWeek";
import FoundingPartners from "./FoundingPartners";
import SponsorsShowcase from "./SponsorsShowcase";

export default function HomeView() {
  return (
    <div className="w-full flex flex-col" id="pv-home">
      <IMWHero />
      <FoundingPartners />
      <section className="w-full bg-white pb-12 sm:pb-16" id="sponsors">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw]">
          <SponsorsShowcase bgClass="bg-white" />
        </div>
      </section>
      <StatsBanner />
      <ExploreWeek />
    </div>
  );
}
