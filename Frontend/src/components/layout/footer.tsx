import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  const WHATSAPP_LINK = "https://wa.me/919421964745?text=Hello! I need an electrician.";
  const TEL_LINK = "tel:+919421964745";

  return (
    <footer className="w-full border-t bg-card text-card-foreground" id="footer">
      <div className="container grid items-center gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="flex flex-col items-start gap-2">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Serving Pune city & nearby areas
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-center">
                      <h3 className="font-semibold">Meet the Owner</h3>
                      <p className="text-muted-foreground">
            AmpFix Services is led by{" "}
            <span className="font-bold text-foreground">
              Aditya Haladkar 
            </span>
             (MAMA), a certified electrician with over 2 years of hands-on experience in residential and commercial electrical work across Pune.
          </p>
          </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={TEL_LINK}><Phone /> Call Now</a>
            </Button>
            <Button variant="outline" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                    <MessageCircle /> WhatsApp Now
                </a>
            </Button>
        </div>
      </div>
      <div className="bg-muted text-muted-foreground">
        <div className="container flex flex-col items-center justify-between gap-2 px-4 py-4 md:flex-row md:px-6">
            <p className="text-xs">
            © {new Date().getFullYear()} AmpFix Services. All rights reserved.
            </p>
            <p className="text-xs">
                Designed by an expert. #RutviRaj
            </p>
        </div>
      </div>
    </footer>
  );
}
