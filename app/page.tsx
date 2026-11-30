import { PROJECTS } from "@/data/projects";
import { HomeHero } from "@/components/HomeHero";
import { SelectedWorkGallery } from "@/components/SelectedWorkGallery";
import { EducationAndStackWeb } from "@/components/EducationAndStackWeb";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Scroll-Driven Portal Hero */}
      <HomeHero />

      {/* Flagship Projects: Sticky Horizontal Scroll Gallery */}
      <SelectedWorkGallery projects={PROJECTS} />

      {/* Education, Experience & Interactive Stack Dependency Web */}
      <EducationAndStackWeb />
    </div>
  );
}
