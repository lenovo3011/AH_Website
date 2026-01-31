import { Award, ShieldCheck, Clock, HardHat } from "lucide-react";

const features = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "Standardized work",
    description: "Reliable and code-compliant electrical solutions executed with precision.",
  },
  {
    icon: <HardHat className="h-10 w-10 text-primary" />,
    title: "Quality Materials",
    description: "We use only ISI-marked wires, switches, and fittings for long-lasting performance.",
  },
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: "On-Time Completion",
    description: "We respect your time and are committed to completing every project on schedule.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Safety First",
    description: "We follow strict safety protocols to ensure a hazard-free work environment.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-card">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Why Choose AmpFix?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Your peace of mind is our top priority.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
