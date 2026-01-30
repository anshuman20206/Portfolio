'use client';
import { researchData } from '@/lib/data';
import { ResearchCard } from '@/components/shared/research-card';

export default function ResearchPage() {
    return (
        <div className="min-h-screen pt-36 pb-12 gradient-mesh">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-16 relative">
                    <h1 className="font-headline text-5xl md:text-6xl font-bold relative text-gradient">Research & Publication</h1>
                    <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto relative">Exploring the frontiers of technology and its application in education.</p>
                </header>
                <div className="max-w-3xl mx-auto">
                    {researchData.map((pub, index) => (
                        <ResearchCard key={index} research={pub} />
                    ))}
                </div>
            </div>
        </div>
    );
}
