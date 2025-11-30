"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function FloatingShape() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-main');

  return (
    <motion.div
      className="relative aspect-video w-full max-w-md overflow-hidden rounded-2xl"
      animate={{
        y: ["-10px", "10px", "-10px"],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {aboutImage && <Image 
        src={aboutImage.imageUrl} 
        alt={aboutImage.description}
        fill
        className="object-cover"
        data-ai-hint={aboutImage.imageHint}
      />}
    </motion.div>
  );
}
