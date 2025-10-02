import { BookOpenCheck, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-blue-400">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <BookOpenCheck className="h-6 w-6 text-accent" />
            <span>Sumit Kumar Verma</span>
          </Link>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-foreground/70 transition-colors hover:text-accent" />
            </Link>
            <Link href="#" aria-label="GitHub">
              <Github className="h-6 w-6 text-foreground/70 transition-colors hover:text-accent" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6 text-foreground/70 transition-colors hover:text-accent" />
            </Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
