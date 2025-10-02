import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { MotionDiv } from "@/components/MotionDiv";
import { about } from "@/lib/data";
import AnimatedBackground from "../AnimatedBackground";

export default function Hero() {
  const animationVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="home" className="relative flex h-[calc(100vh-4rem)] min-h-[500px] items-center justify-center overflow-hidden bg-gradient-to-t from-orange-700 to-white">
       <AnimatedBackground />
       {/* <div className="absolute inset-0 bg-gradient-to-br from-background/30 via-background/70 to-background"></div> */}
       <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
        <MotionDiv
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.2 }}
          className="flex flex-col items-center"
        >
          <MotionDiv variants={animationVariants} transition={{ duration: 0.5, ease: "easeOut" }}>
            <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
              {about.name}
            </h1>
          </MotionDiv>
           <MotionDiv variants={animationVariants} transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}>
            <p className="mx-auto mt-4 max-w-[700px] text-lg text-foreground/80 md:text-xl">
              {about.title}
            </p>
          </MotionDiv>
          <MotionDiv variants={animationVariants} transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}>
            <Button asChild size="lg" className="mt-8">
              <Link href="#about">
                More <ArrowDown className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  );
}