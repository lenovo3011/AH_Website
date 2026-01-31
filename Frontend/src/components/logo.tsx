import Link from "next/link";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold text-primary-foreground", className)}>
      <div className="rounded-md bg-accent p-1">
        <Zap className="h-5 w-5 text-accent-foreground" />
      </div>
      <span className="text-foreground font-headline">AmpFix Services</span>
    </Link>
  );
}
