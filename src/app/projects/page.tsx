import { projectsData } from '@/lib/data';
import { ProjectCard } from '@/components/shared/project-card';

export default function ProjectsPage() {
    return (
        <div className="min-h-screen pt-36 pb-12 gradient-mesh">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-16 relative">
                    <h1 className="font-headline text-5xl md:text-6xl font-bold relative text-gradient">My Projects</h1>
                    <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto relative">A selection of projects that showcase my skills and passion for development.</p>
                </header>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, index) => (
                        <div key={project.id}>
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
