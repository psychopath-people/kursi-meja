import Hero from "@/components/Hero";
import Specifications from "@/components/Specifications";
import Durability from "@/components/Durability";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Specifications />
      <Durability />
      <CallToAction />
      <Footer />
    </main>
  );
};

export default Index;
