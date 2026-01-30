'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CodeXml, Menu } from 'lucide-react';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "flex items-center justify-between glassmorphic rounded-lg px-4 transition-all duration-300",
          scrolled ? 'h-14 mt-2' : 'h-16 mt-4'
        )}>
          <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold text-gradient hover:text-accent transition-colors">
            <CodeXml className="w-7 h-7 text-accent" />
            Anshuman Singh
          </Link>
          
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'px-2 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary hover:bg-primary/10',
                    pathname === link.href ? 'text-primary font-bold bg-primary/5' : 'text-foreground/80'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <ThemeToggle />
            
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="glow-on-hover">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] glassmorphic p-6 border-r-primary/20">
                    <SheetHeader>
                      <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                      <SheetDescription className="sr-only">A list of navigation links to explore the portfolio.</SheetDescription>
                    </SheetHeader>
                    <div className="mb-8">
                        <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold text-gradient">
                            <CodeXml className="w-7 h-7 text-accent" />
                            Anshuman
                        </Link>
                    </div>
                    <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                        <SheetClose asChild key={link.name}>
                            <Link
                                href={link.href}
                                className={cn(
                                'px-4 py-3 rounded-md text-lg font-medium transition-colors hover:text-primary hover:bg-primary/10',
                                pathname === link.href ? 'text-primary font-bold bg-primary/5' : 'text-foreground/80'
                                )}
                            >
                                {link.name}
                            </Link>
                        </SheetClose>
                    ))}
                    </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
