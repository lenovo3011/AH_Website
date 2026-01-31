import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Building, Server, Lightbulb, Wind, BatteryCharging, Wrench, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Home className="h-8 w-8 text-primary" />,
    title: "House Wiring",
    description: "Complete and partial house wiring with high-quality materials for safety and durability.",
  },
  {
    icon: <Building className="h-8 w-8 text-primary" />,
    title: "Apartment Wiring",
    description: "Expert wiring solutions for individual flats and entire apartment complexes.",
  },
  {
    icon: <Server className="h-8 w-8 text-primary" />,
    title: "Switchboard Fitting",
    description: "Installation and repair of modern, safe switchboards and MCB boxes.",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "Lighting Installation",
    description: "Indoor, outdoor, and decorative lighting solutions to brighten up your space.",
  },
  {
    icon: <Wind className="h-8 w-8 text-primary" />,
    title: "Fan Installation",
    description: "Ceiling, wall-mounted, and exhaust fan fitting and repair services.",
  },
  {
    icon: <BatteryCharging className="h-8 w-8 text-primary" />,
    title: "Inverter Wiring",
    description: "Seamless inverter and backup power integration for uninterrupted supply.",
  },
  {
    icon: <Wrench className="h-8 w-8 text-primary" />,
    title: "Fault Fixing",
    description: "Quick and efficient diagnosis and repair of all types of electrical faults.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Maintenance Work",
    description: "Regular check-ups and maintenance to ensure your electrical systems are safe.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-background">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Services</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive electrical solutions for your every need.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                {service.icon}
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
