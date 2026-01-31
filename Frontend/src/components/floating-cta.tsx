"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function FloatingCTA() {
  const isMobile = useIsMobile();
  const WHATSAPP_LINK = "https://wa.me/919421964745?text=Hello! I need an electrician.";
  const TEL_LINK = "tel:+919421964745";
  
  if (isMobile === undefined) return null;

  return (
    <>
      {isMobile ? (
        <div className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden h-16 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <a href={TEL_LINK} className="flex-1 flex items-center justify-center text-sm font-medium text-primary-foreground bg-accent text-accent-foreground h-full">
            <Button variant="link" size="lg" className="h-full w-full text-accent-foreground text-lg"><Phone className="mr-2 h-5 w-5" /> Call Now</Button>
          </a>
          <div className="border-l border-border/40 h-full"></div>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center text-sm font-medium h-full">
            <Button variant="link" size="lg" className="h-full w-full text-foreground text-lg"><MessageCircle className="mr-2 h-5 w-5" /> WhatsApp</Button>
          </a>
        </div>
      ) : (
        <div className="fixed bottom-6 right-6 z-40">
          <Button asChild size="icon" className="h-16 w-16 rounded-full shadow-lg" style={{backgroundColor: '#25D366', color: 'white'}}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
              <MessageCircle className="h-8 w-8" />
            </a>
          </Button>
        </div>
      )}
    </>
  );
}
