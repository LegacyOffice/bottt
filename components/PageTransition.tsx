"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
    children: ReactNode;
}

const variants = {
    hidden: { opacity: 0, x: -20, y: 0 },
    enter: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, x: 20, y: 0 },
};

export default function PageTransition({ children }: PageTransitionProps) {
    return (
        <motion.div
            variants={variants}
            initial="hidden"
            animate="enter"
            exit="exit"
            transition={{ type: "spring", stiffness: 260, damping: 20, duration: 0.4 }}
        >
            {children}
        </motion.div>
    );
}
