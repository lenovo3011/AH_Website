import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative w-full bg-card">
      <div className="container relative z-10 mx-auto flex min-h-[calc(100vh-56px)] flex-col items-center justify-center text-center">
        <div className="max-w-3xl space-y-6">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Trusted Electrician in <span className="text-primary">Pune city</span>
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Safe, Fast & Affordable Electrical Services for Your Home and Business.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="tel:+919421964745">
                <Phone className="mr-2 h-5 w-5" /> Call Now
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://wa.me/919421964745?text=Hello! I need an electrician." target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
