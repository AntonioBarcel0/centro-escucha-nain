import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContactFormModal from "@/components/ContactFormModal";

const Contacto = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <section id="contacto" className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Info */}
            <div>
              <span className="inline-block text-sm font-medium text-olive-light uppercase tracking-wider mb-4">
                Contacto
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
                Estamos aquí para ti
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                No dudes en contactarnos. El primer paso es el más importante, 
                y nosotros estamos aquí para acompañarte.
              </p>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-cream hover:bg-cream-dark transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Ubicación</h4>
                    <p className="text-muted-foreground text-sm">
                      Úbeda, Jaén<br />
                      Diócesis de Jaén
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-cream hover:bg-cream-dark transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Teléfono</h4>
                    <p className="text-muted-foreground text-sm">
                      Disponible tras solicitar cita
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-cream hover:bg-cream-dark transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Horario de atención</h4>
                    <p className="text-muted-foreground text-sm">
                      Mañanas: 9:00 - 14:00<br />
                      Tardes: 16:00 - 20:00
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-cream hover:bg-cream-dark transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Email</h4>
                    <p className="text-muted-foreground text-sm">
                      contacto@nain.es
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: CTA Card */}
            <div className="bg-cream rounded-2xl p-8 lg:p-10 border border-border shadow-soft">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Heart size={32} className="text-primary" />
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-4">
                  Primera Acogida
                </h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Rellena nuestro formulario de primera acogida y nos pondremos en contacto 
                  contigo para agendar una cita. El servicio es completamente gratuito y confidencial.
                </p>
                <Button 
                  variant="cta" 
                  size="xl" 
                  className="w-full"
                  onClick={() => setIsFormOpen(true)}
                >
                  Solicitar Acompañamiento
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  🔒 Tus datos son tratados con estricta confidencialidad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactFormModal open={isFormOpen} onOpenChange={setIsFormOpen} />
    </>
  );
};

export default Contacto;
