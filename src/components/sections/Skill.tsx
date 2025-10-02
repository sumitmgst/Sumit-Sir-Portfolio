import { programmingSkills } from "@/lib/data";
import { MotionDiv } from "@/components/MotionDiv";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function Skills() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="w-full py-16 md:py-24 lg:py-32 bg-blue-950">
      <div className="container mx-auto px-4 md:px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl text-white">
            Programming Skills
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/80 md:text-lg text-white">
            A showcase of my technical abilities and tools I use.
          </p>
        </MotionDiv>
        <MotionDiv
          className="grid max-w-4xl mx-auto gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {programmingSkills.map((skill, index) => (
            <MotionDiv key={index} variants={itemVariants}>
              <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  <Image src={skill.icon} alt={skill.name} width={48} height={48} className="h-12 w-12" />
                  <p className="font-semibold">{skill.name}</p>
                </CardContent>
              </Card>
            </MotionDiv>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
