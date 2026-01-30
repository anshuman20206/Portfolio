'use client';

import { skillsData } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export function SkillsGrid() {
    const fadeInAnimationVariants = {
        initial: {
            opacity: 0,
            y: 50,
        },
        animate: (index: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.08 * index,
            },
        }),
    };

    return (
        <section>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16 text-gradient">
                Skills & Technologies
            </h2>
            {Object.entries(skillsData).map(([category, skills]) => (
                <div key={category} className="mb-12">
                    <h3 className="font-headline text-2xl md:text-3xl font-bold mb-6 text-center text-primary">{category}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {skills.map((skill, index) => (
                             <motion.div
                                key={skill.name}
                                variants={fadeInAnimationVariants}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true }}
                                custom={index}
                            >
                                <Card className="glassmorphic p-4 flex flex-col items-center justify-center aspect-square transition-all duration-300 hover:border-accent hover:shadow-accent/20 hover:-translate-y-1">
                                    <div className="w-16 h-16 mb-4 text-accent flex items-center justify-center">
                                        <skill.icon className="w-12 h-12" />
                                    </div>
                                    <p className="mt-2 text-sm font-semibold text-center font-headline">{skill.name}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
}
