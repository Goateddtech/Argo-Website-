import { Hero } from "@/components/sections/hero";
import { Platforms } from "@/components/sections/platforms";
import { SocialProof } from "@/components/sections/social-proof";
import { Problem } from "@/components/sections/problem";
import { Philosophies } from "@/components/sections/philosophies";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { ArgoDifference } from "@/components/sections/argo-difference";
import { WhoItsFor } from "@/components/sections/who-its-for";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Platforms />
      <SocialProof />
      <Problem />
      <Philosophies />
      <WhatWeDo />
      <ArgoDifference />
      <WhoItsFor />
      <CTASection />
    </>
  );
}
