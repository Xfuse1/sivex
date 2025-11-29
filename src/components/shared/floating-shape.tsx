"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function FloatingShape() {
  return (
    <motion.div
      className="w-[200px] h-[200px] md:w-[300px] md:h-[300px]"
      animate={{
        y: ["-10px", "10px", "-10px"],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Image 
        src="https://i.postimg.cc/QxL8zd7D/sivix.png" 
        alt="Sivex Logo" 
        width={300} 
        height={300}
        className="object-contain"
      />
    </motion.div>
  );
}
