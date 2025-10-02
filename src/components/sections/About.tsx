import Image from "next/image";
import { about, skills } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { MotionDiv } from "../MotionDiv";
import profile from "@/images/image.png"

export default function About() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-blue-950">
      <MotionDiv
        className="container mx-auto grid gap-12 px-4 md:grid-cols-2 md:px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <MotionDiv
          className="flex justify-center"
          variants={itemVariants}
        >
          <Image
            // src={about.headshot.imageUrl}
            src={profile}
            alt="s"
            width={400}
            height={400}
            className="rounded-full object-cover drop-shadow-lg aspect-square"
            data-ai-hint={about.headshot.imageHint}
          />
        </MotionDiv>
        <div className="flex flex-col justify-center space-y-6">
          <MotionDiv variants={itemVariants}>
            <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl text-white">
              About Me
            </h2>
          </MotionDiv>
          <MotionDiv variants={itemVariants}>
            <p className="max-w-prose text-foreground/80 md:text-lg text-white">
              {about.bio}
            </p>
          </MotionDiv>
          <MotionDiv variants={itemVariants}>
            <h3 className="text-xl font-semibold tracking-tight text-primary">
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </MotionDiv>
        </div>
      </MotionDiv>
    </section>
  );
}
