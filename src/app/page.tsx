import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { FeaturedPhotography } from "@/components/home/FeaturedPhotography";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCta } from "@/components/home/ContactCta";
import { StudioJsonLd } from "@/components/seo/StudioJsonLd";

export default function Home() {
  return (
    <>
      <StudioJsonLd />
      <Hero />
      <Intro />
      <FeaturedPhotography />
      <CategoryIndex />
      <SelectedProjects />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
