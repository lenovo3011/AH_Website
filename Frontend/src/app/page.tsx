import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import WhyChooseUs from "@/components/sections/why-choose-us";
import Gallery from "@/components/sections/gallery";
import Pricing from "@/components/sections/pricing";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";
import FloatingCTA from "@/components/floating-cta";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Gallery />
        {/* <Pricing /> */}
        <Testimonials />
        {/* <Contact /> */}
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
