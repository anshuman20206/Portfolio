'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

type Achievement = {
    icon: React.ElementType;
    title: string;
    description: string;
};

export function AchievementCard({ achievement, index }: { achievement: Achievement, index: number }) {
    const { icon: Icon, title, description } = achievement;
    
    const variants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { 
            opacity: 1, 
            scale: 1,
            transition: {
                delay: index * 0.15,
                duration: 0.4
            }
        }
    };

    return (
        <motion.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            <Card className="glassmorphic h-full text-center flex flex-col items-center p-6 transition-all duration-300 hover:border-accent hover:shadow-accent/20 hover:-translate-y-2">
                <CardHeader className="p-0">
                    <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
                        <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-4">
                    <p className="text-muted-foreground">{description}</p>
                </CardContent>
            </Card>
        </motion.div>
    );
}
