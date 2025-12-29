import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuienesSomos from "@/components/QuienesSomos";
import NuestraFuncion from "@/components/NuestraFuncion";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <QuienesSomos />
        <NuestraFuncion />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
