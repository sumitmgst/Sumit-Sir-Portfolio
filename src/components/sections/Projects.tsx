"use client";

import { useState } from "react";
import { publications } from "@/lib/data";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/ProjectCard";
import { MotionDiv } from "../MotionDiv";

export default function Projects() {
  const categories = ["All", ...Array.from(new Set(publications.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? publications
      : publications.filter((p) => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="publications" className="w-full py-16 md:py-24 lg:py-32 bg-blue-950">
      <div className="container mx-auto px-4 md:px-6">
        <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl text-white">
            Publications
          </h2>
          <p className="mx-auto mb-12 max-w-[700px] text-center text-foreground/80 md:text-lg text-white">
            A selection of my published work.
          </p>
        </MotionDiv>

        <MotionDiv 
            className="mb-12 flex flex-wrap justify-center gap-2  "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </MotionDiv>

        <MotionDiv
          className="grid gap-8 sm:grid-cols-1 lg:grid-cols-1"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
