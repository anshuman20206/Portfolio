'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Download } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Research = {
    icon: React.ElementType;
    title: string;
    author: string;
    journal: string;
    date: string;
    description: string;
    link: string;
    keywords: string[];
};

export function ResearchCard({ research }: { research: Research }) {
    const { icon: Icon, title, author, journal, date, description, link, keywords } = research;
    return (
         <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <Card className="glassmorphic h-full flex flex-col p-2">
                <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                           <Icon className="w-8 h-8 text-primary" />
                        </div>
                         <Button asChild variant="outline" size="sm" className="glow-on-hover mt-1">
                            <Link href={link} download>
                               <Download className="w-4 h-4" />
                               <span>Download</span>
                            </Link>
                        </Button>
                    </div>
                    <CardTitle className="font-headline pt-4">{title}</CardTitle>
                    <CardDescription>{author}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                    <div>
                        <p className="text-foreground/80 mb-4">{description}</p>
                        <div className="text-xs text-muted-foreground">
                            <p>{journal}</p>
                            <p>{date}</p>
                        </div>
                    </div>
                    <div className="mt-6">
                        <h4 className="font-headline text-lg font-semibold mb-3 text-primary">Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                            {keywords.map((keyword) => (
                                <Badge key={keyword} variant="secondary" className="text-sm">{keyword}</Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
