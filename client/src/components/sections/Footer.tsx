import { personalInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="py-8 bg-secondary border-t border-border">
      <div className="container px-4 md:px-6 text-center">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
