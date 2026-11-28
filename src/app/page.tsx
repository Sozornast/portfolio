import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Experience } from "@/components/site/experience";
import { Portfolio } from "@/components/site/portfolio";
import { Skills } from "@/components/site/skills";
import { Education } from "@/components/site/education";
import { GameJams } from "@/components/site/gamejams";
import { Conferences } from "@/components/site/conferences";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Portfolio />
        <Skills />
        <Education />
        <GameJams />
        <Conferences />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
