'use client';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";

export function AboutSection() {
    const visual = PlaceHolderImages.find(p => p.id === "about-visual");

    return (
        <section className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="glassmorphic p-8 rounded-lg"
            >
                <h3 className="font-headline text-3xl font-bold text-primary mb-4">My Story</h3>
                <p className="text-muted-foreground space-y-4">
                    <span>
                        As a passionate and driven final-year Computer Science student, I am deeply fascinated by the power of technology to solve real-world problems. My journey into programming began with a curiosity-driven exploration of Java, which quickly evolved into a passion for backend development and building scalable systems.
                    </span>
                    <span>
                        I thrive on challenges and enjoy diving deep into complex problems, whether it's designing efficient algorithms or architecting robust software solutions. Beyond coding, I am an active community member, dedicated to mentoring my peers and organizing technical events to foster a culture of collaborative learning.
                    </span>
                </p>
            </motion.div>
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square"
            >
                {visual && (
                     <Image
                        src={visual.imageUrl}
                        alt="Abstract creative logic"
                        fill
                        className="object-cover rounded-lg shadow-2xl shadow-black/30"
                        data-ai-hint={visual.imageHint}
                    />
                )}
            </motion.div>
        </section>
    );
}
