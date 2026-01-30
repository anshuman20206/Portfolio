import { ContactForm } from '@/components/shared/contact-form';
import { Github, Linkedin, Mail, MapPin, Phone, Twitter, Code } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-36 pb-12 gradient-mesh">
             <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-12 relative">
                    <h1 className="font-headline text-5xl md:text-6xl font-bold relative text-gradient">Get In Touch</h1>
                    <p className="mt-4 text-lg text-foreground/80 relative">I'm always open to discussing new projects, creative ideas, or opportunities for collaboration.</p>
                </header>
                <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
                    <div className="space-y-8 mt-2">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <Mail className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-xl text-primary">Email</h3>
                                <a href="mailto:anshumangdg@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">anshumangdg@gmail.com</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <Phone className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-xl text-primary">Phone</h3>
                                <a href="tel:+917678240178" className="text-muted-foreground hover:text-primary transition-colors">+91 7678240178</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <MapPin className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-xl text-primary">Location</h3>
                                <p className="text-muted-foreground">New Delhi, India</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-headline text-xl text-primary mt-4">Socials</h3>
                            <div className="flex items-center space-x-4 pt-2">
                               <a href="https://github.com/anshuman20206" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="p-3 bg-card/50 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors glow-on-hover">
                                <Github className="w-6 h-6" />
                                </a>
                                <a href="https://www.linkedin.com/in/anshumansinghsdd/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="p-3 bg-card/50 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors glow-on-hover">
                                    <Linkedin className="w-6 h-6" />
                                </a>
                                <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile" className="p-3 bg-card/50 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors glow-on-hover">
                                    <Twitter className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                         <div>
                            <h3 className="font-headline text-xl text-primary mt-4">Coding Profiles</h3>
                            <div className="flex items-center space-x-4 pt-2">
                               <a href="https://leetcode.com/u/anshuman_sachin/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode Profile" className="p-3 bg-card/50 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors glow-on-hover">
                                <Code className="w-6 h-6" />
                                </a>
                                <a href="https://www.geeksforgeeks.org/profile/anshuman_sachin" target="_blank" rel="noopener noreferrer" aria-label="GeeksForGeeks Profile" className="p-3 bg-card/50 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors glow-on-hover">
                                    <Code className="w-6 h-6" />
                                </a>
                                <a href="https://www.hackerrank.com/profile/anshumangdg" target="_blank" rel="noopener noreferrer" aria-label="HackerRank Profile" className="p-3 bg-card/50 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors glow-on-hover">
                                    <Code className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
