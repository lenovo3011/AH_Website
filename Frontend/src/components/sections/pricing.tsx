import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingTiers = [
  {
    name: "Standard Services",
    price: "XXX",
    isStarting: true,
    items: [
      "Fan Installation",
      "Light/Chandelier Fitting",
      "Switch/Socket Replacement",
      "Exhaust Fan Installation",
    ],
  },
  {
    name: "Advanced Services",
    price: "XXX",
    isStarting: true,
    items: [
      "Switchboard Fitting",
      "Inverter Wiring & Setup",
      "MCB Box Installation",
      "New Circuit Wiring",
    ],
  },
  {
    name: "Complete Wiring",
    price: "On Inspection",
    isStarting: false,
    items: [
      "Full House/Apartment Wiring",
      "Wiring for New Construction",
      "Renovation Wiring Projects",
      "Customized Consultation",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-card">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Transparent Pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No hidden costs. Clear and fair pricing for all services.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className="flex flex-col">
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>
                  <span className="text-3xl font-bold text-foreground">₹{tier.price}</span>
                  {tier.isStarting && <span className="text-muted-foreground">/ starting</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between">
                <ul className="space-y-3">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <a href="#contact">Get a Quote</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Note: Prices may vary based on work complexity, materials, and site conditions.
        </p>
      </div>
    </section>
  );
}
