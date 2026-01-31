import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Rohit Patil",
    role: "Home Owner, Kothrud",
    avatar: "RP",
    text: "खूप छान सर्विस 👍 घराचं wiring clean आणि safe केलं. वेळेवर आले आणि काम पण neat. Pune मध्ये electrician हवा असेल तर AmpFix best आहे.",
  },
  {
    name: "Sandeep More",
    role: "Flat Owner, Baner",
    avatar: "SM",
    text: "Had a fan and switchboard issue. Called AmpFix and they came same day. Work was quick, clean and no extra charges. Happy with the service.",
  },
  {
    name: "Anil Kumar",
    role: "Flat Owner, Hadapsar",
    avatar: "AK",
    text: "रात को electrical fault आया था और ये लोग जल्दी आ गए। Problem properly explain किया और safe solution दिया। Genuine service.",
  },
  {
    name: "Pooja Sawant",
    role: "Home Owner, Wakad",
    avatar: "PS",
    text: "New flat wiring ke liye AmpFix choose केला and totally worth it. Quality materials use केलेत आणि finishing ekdum proper आहे.",
  },
  {
    name: "Priya Singh",
    role: "Builder, Pune",
    avatar: "PS",
    text: "As a builder, I’ve worked with many electricians. AmpFix Services are reliable, understand site requirements and deliver quality work on time.",
  },
  {
    name: "Ravi Thakur",
    role: "Resident, Karve Nagar",
    avatar: "RT",
    text: "Switchboard fitting aur lights installation karaya tha. Kaam fast aur clean hua. Price bhi reasonable tha. Recommended.",
  },
  {
    name: "Nilesh Joshi",
    role: "Home Owner, Sinhagad Road",
    avatar: "NJ",
    text: "काम एकदम neat 👍 Fan installation आणि inverter wiring करून घेतली. Safety नीट पाळली. Trustworthy service आहे.",
  },
  {
    name: "Akash Raut",
    role: "IT Professional, Hinjewadi",
    avatar: "AR",
    text: "Called them late evening for an electrical fault. Response was fast and issue fixed properly. Very polite and professional.",
  },
  {
    name: "Manish Deshmukh",
    role: "Resident, Aundh",
    avatar: "MD",
    text: "आईच्या घरात wiring problem होती. AmpFix टीमने complete check करून issue solve केला. बोलण्यात simple, कामात expert.",
  },
  {
    name: "R. Sharma",
    role: "Home Owner, Pune",
    avatar: "RS",
    text: "Good service overall. On-time visit, clear explanation of the issue and neat work. Prices are transparent. Fully satisfied 👍",
  },
];


export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-background">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real feedback from our satisfied clients.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col justify-between">
              <CardContent className="p-6">
                <blockquote className="text-lg italic text-foreground">
                  " {testimonial.text} "
                </blockquote>
              </CardContent>
              <div className="flex items-center gap-4 border-t bg-muted/50 px-6 py-4">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${testimonial.name}`} />
                  <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
