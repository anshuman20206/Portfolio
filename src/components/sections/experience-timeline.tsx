'use client';
import { experienceData } from '@/lib/data';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function ExperienceTimeline() {
    return (
        <section>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
                Experience & Leadership
            </h2>
            <div className="relative container max-w-4xl mx-auto">
                <div className="absolute top-0 h-full w-0.5 bg-primary/20 left-4 md:left-1/2 md:-translate-x-1/2"></div>
                
                {experienceData.map((item, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className={cn(
                            "relative pl-12 md:pl-0 mb-12",
                            index % 2 === 0 ? "md:text-left" : "md:text-right"
                        )}>
                         
                         <div className={cn(
                            "text-primary-foreground rounded-full p-3 absolute top-0 bg-primary flex items-center justify-center shadow-lg shadow-primary/30",
                            "left-4 -translate-x-1/2",
                            "md:left-1/2 md:-translate-x-1/2"
                         )}>
                             <item.icon className="w-6 h-6"/>
                         </div>
                        
                         <div className={cn(
                            "p-6 rounded-lg glassmorphic md:w-1/2",
                            index % 2 === 0 
                                ? "md:ml-[calc(50%+2rem)]"
                                : "md:mr-[calc(50%+2rem)]"
                         )}>
                            <p className="text-sm font-semibold text-primary">{item.date}</p>
                            <h3 className="font-headline text-xl font-bold mt-1">{item.title}</h3>
                            <p className="mt-2 text-muted-foreground">{item.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
