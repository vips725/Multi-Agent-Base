import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"

function LoadingAnimation() {
    const labels = ["Thinking", "Analyzing", "Reasoning", "Generating"]
    const [labelIndex, setLabelIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setLabelIndex((prev) => (prev + 1) % labels.length)
        }, 1800)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className='flex items-center gap-3 py-2'>
            <motion.span
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <AnimatePresence mode='wait'>
                <motion.span
                    key={labels[labelIndex]}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="font-serif text-[15px] italic text-muted-foreground"
                >
                    {labels[labelIndex]}…
                </motion.span>
            </AnimatePresence>
        </div>
    )
}

export default LoadingAnimation
