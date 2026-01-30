'use client';
import { Button } from '@/components/ui/button';
import { ArrowDown, Download, Send, Github, Linkedin, Code } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function HeroSection() {
    const scrollToContent = () => {
        const firstSection = document.querySelector('main > div > section');
        if (firstSection) {
            firstSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden gradient-mesh">
            <div className="absolute inset-0 z-10 bg-background/60 backdrop-blur-sm" />

            <div className="relative z-20 text-center p-4">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4"
                >
                    <span className="block">Anshuman Singh</span>
                    <span className="block text-gradient">Full Stack Developer</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 mb-8"
                >
                    Building digital experiences that empower communities, enhance collaboration, and solve real-world problems through technology.
                </motion.p>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-wrap gap-4 justify-center"
                >
                    <Button size="lg" asChild className="glow-on-hover font-bold">
                       <Link href="/projects">View Projects <ArrowDown className="ml-2" /></Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="glow-on-hover font-bold">
                        <a href="/resume/ANSHUMAN-SINGH.pdf" download>
                            Download Resume <Download className="ml-2" />
                        </a>
                    </Button>
                     <Button size="lg" variant="ghost" asChild className="glow-on-hover font-bold">
                        <Link href="/contact">Contact Me <Send className="ml-2" /></Link>
                    </Button>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-wrap gap-3 justify-center mt-8"
                >
                    <Button variant="outline" size="sm" asChild className="glow-on-hover">
                        <Link href="https://github.com/anshuman20206" target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2" /> GitHub
                        </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild className="glow-on-hover">
                        <Link href="https://www.linkedin.com/in/anshumansinghsdd/" target="_blank" rel="noopener noreferrer">
                            <Linkedin className="mr-2" /> LinkedIn
                        </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild className="glow-on-hover">
                        <Link href="https://leetcode.com/u/anshuman_sachin/" target="_blank" rel="noopener noreferrer">
                            <Code className="mr-2" /> LeetCode
                        </Link>
                    </Button>
                     <Button variant="outline" size="sm" asChild className="glow-on-hover">
                        <Link href="https://www.geeksforgeeks.org/profile/anshuman_sachin" target="_blank" rel="noopener noreferrer">
                            <Code className="mr-2" /> GeeksForGeeks
                        </Link>
                    </Button>
                     <Button variant="outline" size="sm" asChild className="glow-on-hover">
                        <Link href="https://www.hackerrank.com/profile/anshumangdg" target="_blank" rel="noopener noreferrer">
                            <Code className="mr-2" /> HackerRank
                        </Link>
                    </Button>
                </motion.div>
            </div>
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute bottom-8 text-center w-full z-20"
              >
                <button onClick={scrollToContent} className="animate-bounce">
                  <ArrowDown className="w-6 h-6 text-primary" />
                </button>
              </motion.div>
        </section>
    );
}
