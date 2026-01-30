import { HeroSection } from '@/components/sections/hero-section';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { AboutTimeline } from '@/components/sections/experience-timeline';
import { SkillsGrid } from '@/components/sections/skills-grid';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32 my-24 md:my-32">
        
        <section>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">About Me</h2>
          <p className="text-center max-w-3xl mx-auto text-lg text-muted-foreground mb-8">
            A passionate final-year Computer Science student with a love for problem-solving, building scalable systems, and mentoring peers. My journey is driven by curiosity and a desire to create technology that empowers communities.
          </p>
          <div className="text-center">
            <Button asChild variant="outline" className="glow-on-hover">
              <Link href="/about">Learn More <ChevronRight className="ml-2" /></Link>
            </Button>
          </div>
        </section>

        <section>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12 text-gradient">Featured Projects</h2>
          <p className="text-center max-w-3xl mx-auto text-lg text-muted-foreground mb-8">
            Here are a few projects I've worked on recently. Want to see more?
          </p>
          <div className="text-center">
            <Button asChild variant="outline" className="glow-on-hover">
              <Link href="/projects">Explore All Projects <ChevronRight className="ml-2" /></Link>
            </Button>
          </div>
        </section>

        <SkillsGrid />
      </div>
    </div>
  );
}
