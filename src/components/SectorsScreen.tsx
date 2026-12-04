import { Suspense } from "react";
import HomeAnimations, { HomeMotion } from "@/components/HomeAnimations";
import SectorsDirectory from "@/components/SectorsDirectory";
import SectorsHero from "@/components/SectorsHero";

export default function SectorsScreen() {
  return (
    <HomeAnimations deferMotion>
      <Suspense fallback={null}>
        <SectorsHero />
        <SectorsDirectory />
        <HomeMotion />
      </Suspense>
    </HomeAnimations>
  );
}
