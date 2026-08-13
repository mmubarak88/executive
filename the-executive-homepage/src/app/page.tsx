import { SiteNav } from "@/components/navigation/SiteNav";
import { DirectoryRail } from "@/components/navigation/DirectoryRail";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { TheIdea } from "@/components/sections/TheIdea";
import { Experience } from "@/components/sections/Experience";
import { Spaces } from "@/components/sections/Spaces";
import { BeyondTheDesk } from "@/components/sections/BeyondTheDesk";
import { Community } from "@/components/sections/Community";
import { Events } from "@/components/sections/Events";
import { SocialProof } from "@/components/sections/SocialProof";
import { Membership } from "@/components/sections/Membership";
import { FinalMoment } from "@/components/sections/FinalMoment";

export default function Home() {
  return (
    <>
      <SiteNav />
      <DirectoryRail />
      <main>
        <Hero />
        <TheIdea />
        <Experience />
        <Spaces />
        <BeyondTheDesk />
        <Community />
        <Events />
        <SocialProof />
        <Membership />
        <FinalMoment />
      </main>
      <SiteFooter />
    </>
  );
}
