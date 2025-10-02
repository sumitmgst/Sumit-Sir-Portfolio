"use client";

import { useState, useEffect } from "react";
import { MotionDiv } from "./MotionDiv";

type CircleConfig = {
  x: string;
  y: string;
  scale: number;
  opacity: number;
  animateX: number;
  animateY: number;
  rotate: number;
  duration: number;
  width: string;
  height: string;
};

const AnimatedBackground = () => {
    const [circles, setCircles] = useState<CircleConfig[]>([]);

    useEffect(() => {
        const generateCircles = () => {
            return Array.from({ length: 15 }).map(() => ({
                x: `${Math.random() * 100}vw`,
                y: `${Math.random() * 100}vh`,
                scale: Math.random() * 0.5 + 0.5,
                opacity: Math.random() * 0.1 + 0.05,
                animateX: (Math.random() - 0.5) * 400,
                animateY: (Math.random() - 0.5) * 400,
                rotate: Math.random() * 360,
                duration: Math.random() * 40 + 30,
                width: `${Math.random() * 150 + 50}px`,
                height: `${Math.random() * 150 + 50}px`,
            }));
        };
        setCircles(generateCircles());
    }, []);

    if (circles.length === 0) {
        return <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-background"></div>;
    }

    return (
        <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-background">
            {circles.map((circle, i) => (
                <MotionDiv
                    key={i}
                    initial={{ 
                        x: circle.x, 
                        y: circle.y,
                        scale: circle.scale,
                        opacity: circle.opacity
                    }}
                    animate={{
                        x: `+=${circle.animateX}`,
                        y: `+=${circle.animateY}`,
                        rotate: circle.rotate,
                    }}
                    transition={{
                        duration: circle.duration,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "linear",
                    }}
                    className="absolute rounded-full bg-primary/20"
                    style={{
                        width: circle.width,
                        height: circle.height,
                    }}
                />
            ))}
        </div>
    );
};

export default AnimatedBackground;
