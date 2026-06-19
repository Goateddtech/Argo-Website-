import { Hero } from "@/components/sections/hero";
import { WhatArgoDoes } from "@/components/sections/what-argo-does";
import { Platforms } from "@/components/sections/platforms";
import { SocialProof } from "@/components/sections/social-proof";
import { Gap } from "@/components/sections/gap";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatArgoDoes />
      <Platforms />
      <SocialProof />
      <Gap />
      <CTASection />
    </>
  );
}
