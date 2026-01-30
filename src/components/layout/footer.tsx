import { Github, Linkedin, Twitter, Code } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-background/50 border-t border-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Anshuman Singh. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <a href="https://github.com/anshuman20206" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/anshumansinghsdd/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
             <a href="https://leetcode.com/u/anshuman_sachin/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Code className="w-5 h-5" />
            </a>
            <a href="https://www.geeksforgeeks.org/profile/anshuman_sachin" target="_blank" rel="noopener noreferrer" aria-label="GeeksForGeeks Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Code className="w-5 h-5" />
            </a>
            <a href="https://www.hackerrank.com/profile/anshumangdg" target="_blank" rel="noopener noreferrer" aria-label="HackerRank Profile" className="text-muted-foreground hover:text-primary transition-colors">
              <Code className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
