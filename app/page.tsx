import { Hero } from "@/components/Hero";
import { AboutExperience } from "@/components/AboutExperience";
import { Projects } from "@/components/Projects";
import { GitHubStats } from "@/components/GitHubStats";
import { Skills } from "@/components/Skills";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <AboutExperience />
      <Projects />
      <GitHubStats />
      <Skills />
      <Resume />
      <Contact />
    </main>
  );
}
