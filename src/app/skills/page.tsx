import { SkillsGrid } from '@/components/sections/skills-grid';

export default function SkillsPage() {
    return (
        <div className="min-h-screen pt-36 pb-12 gradient-mesh">
             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <SkillsGrid />
            </div>
        </div>
    );
}
