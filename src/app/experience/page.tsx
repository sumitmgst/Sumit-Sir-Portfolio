import { experiences } from "@/lib/data";
import { MotionDiv } from "@/components/MotionDiv";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="experience" className="w-full py-16 md:py-24 lg:py-32 bg-blue-950">
      <div className="container mx-auto px-4 md:px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl text-white">
            Teaching Experience
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/80 md:text-lg text-white">
            A timeline of my professional journey in the field of education.
          </p>
        </MotionDiv>
        <MotionDiv 
          className="relative max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
          {experiences.map((exp, index) => (
            <MotionDiv
              key={index}
              variants={itemVariants}
              className="mb-12 flex items-center w-full"
            >
              <div className="w-1/2 flex justify-end">
                {index % 2 === 0 && (
                  <Card className="w-11/12">
                    <CardHeader>
                      <CardTitle>{exp.role}</CardTitle>
                      <CardDescription>{exp.institution} | {exp.period}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>{exp.description}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
              <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Briefcase className="h-5 w-5" />
              </div>
              <div className="w-1/2 flex justify-start">
                 {index % 2 !== 0 && (
                  <Card className="w-11/12">
                     <CardHeader>
                      <CardTitle>{exp.role}</CardTitle>
                      <CardDescription>{exp.institution} | {exp.period}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>{exp.description}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </MotionDiv>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
