import Image from "next/image";
import type { publications } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MotionDiv } from "./MotionDiv";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";

type ProjectCardProps = {
  project: (typeof publications)[0];
};

export default function ProjectCard({ project }: ProjectCardProps) {
    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
    };

  return (
    <MotionDiv variants={cardVariants}>
        <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col ">
            <CardHeader>
                {/* <div className="relative mb-4 aspect-video overflow-hidden rounded-lg h-25">
                    <Image
                        src={project.image.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={project.image.imageHint}
                    />
                </div> */}
                <Badge variant="outline" className="w-fit">{project.category}</Badge>
                <CardTitle className="pt-2">{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <CardDescription>{project.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
                 <Button asChild variant="link" className="p-0 h-auto">
                    <Link href={project.link}>
                        Read More <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    </MotionDiv>
  );
}
