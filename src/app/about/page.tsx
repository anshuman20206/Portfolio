import { AboutSection } from '@/components/sections/about-section';

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24 pb-12 gradient-mesh">
             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-16 relative">
                    <h1 className="font-headline text-5xl md:text-6xl font-bold relative text-gradient">About Me</h1>
                    <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto relative">My journey into the world of technology, driven by curiosity and a passion for problem-solving.</p>
                </header>
                <AboutSection />
            </div>
        </div>
    );
}
