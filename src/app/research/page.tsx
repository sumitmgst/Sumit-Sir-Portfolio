import { researchInterests } from "@/lib/data";
import { MotionDiv } from "@/components/MotionDiv";
import { Lightbulb } from "lucide-react";

export default function Research() {
    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2, duration: 0.5 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

  return (
    <section id="research" className="w-full py-16 md:py-24 lg:py-32 bg-blue-950">
      <div className="container mx-auto px-4 md:px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl text-white">
            Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/80 md:text-lg">
            {/* My research explores the intersection of pedagogy, technology, and equity to create more effective and inclusive learning experiences. */}
          </p>
        </MotionDiv>
        <MotionDiv
            className="grid max-w-4xl mx-auto gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
          {researchInterests.map((interest, index) => (
            <MotionDiv
              key={index}
              variants={itemVariants}
              className="flex items-start gap-5 border-2 p-5 rounded-lg font-bold bg-slate-300"
            >
              <div className="flex-shrink-0">
                <Lightbulb className="h-6 w-6 text-accent" />
              </div>
              <p className="text-foreground/90">{interest}</p>
            </MotionDiv>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
