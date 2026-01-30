'use client';
import { achievementsData } from '@/lib/data';
import { AchievementCard } from '@/components/shared/achievement-card';

export default function AchievementsPage() {
    return (
        <div className="min-h-screen pt-36 pb-12 gradient-mesh">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-16 relative">
                    <h1 className="font-headline text-5xl md:text-6xl font-bold relative text-gradient">Achievements & Milestones</h1>
                    <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto relative">A collection of my proudest accomplishments and recognitions.</p>
                </header>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {achievementsData.map((achievement, index) => (
                        <AchievementCard key={index} achievement={achievement} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
