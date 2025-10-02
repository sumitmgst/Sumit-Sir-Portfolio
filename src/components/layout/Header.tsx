"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, BookOpenCheck } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300  bg-blue-400",
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-lg  bg-blue-400"
          : "bg-transparent  bg-blue-400"
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6  bg-blue-400">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <BookOpenCheck className="h-6 w-6 text-accent" />
          <span>Sumit Kumar Verma</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>
                   <Link href="/" className="flex items-center gap-2 font-bold text-lg" onClick={closeMobileMenu}>
                    <BookOpenCheck className="h-6 w-6 text-accent" />
                    <span>Sumit Kumar Verma!</span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium"
                    onClick={closeMobileMenu}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
