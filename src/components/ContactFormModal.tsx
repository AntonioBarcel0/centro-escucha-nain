import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, ChevronRight, ChevronLeft, Send, Frown, Meh, Smile, Heart, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  // Step 1: Personal Details
  name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres").max(100, "El nombre es demasiado largo"),
  age: z.string().min(1, "Por favor indica tu edad"),
  phone: z.string().trim().min(9, "Introduce un teléfono válido").max(15, "Teléfono inválido"),
  email: z.string().trim().email("Introduce un email válido").max(255, "Email demasiado largo"),
  // Step 2: Availability
  availability: z.enum(["morning", "afternoon"], { required_error: "Selecciona tu disponibilidad" }),
  // Step 3: Context
  reason: z.string().min(1, "Selecciona un motivo"),
  situation: z.string().trim().min(10, "Por favor, cuéntanos un poco más").max(1000, "El texto es demasiado largo"),
  feeling: z.number().min(1).max(5),
});

type FormValues = z.infer<typeof formSchema>;

const steps = [
  { id: 1, title: "Datos Personales", description: "Tu información de contacto" },
  { id: 2, title: "Disponibilidad", description: "Cuándo podemos contactarte" },
  { id: 3, title: "Tu Situación", description: "Cuéntanos más sobre ti" },
];

const emotionOptions = [
  { value: 1, icon: Frown, label: "Muy mal", color: "text-red-400" },
  { value: 2, icon: Meh, label: "Regular", color: "text-orange-400" },
  { value: 3, icon: Smile, label: "Neutral", color: "text-yellow-500" },
  { value: 4, icon: Heart, label: "Mejor", color: "text-olive-light" },
  { value: 5, icon: Sparkles, label: "Esperanzado/a", color: "text-primary" },
];

const reasonOptions = [
  { value: "duelo", label: "Duelo" },
  { value: "soledad", label: "Soledad" },
  { value: "enfermedad", label: "Enfermedad" },
  { value: "otro", label: "Otro" },
];

interface ContactFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ContactFormModal = ({ open, onOpenChange }: ContactFormModalProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: "",
      phone: "",
      email: "",
      availability: undefined,
      reason: "",
      situation: "",
      feeling: 3,
    },
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormValues)[] = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ["name", "age", "phone", "email"];
    } else if (currentStep === 2) {
      fieldsToValidate = ["availability"];
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Solicitud enviada",
      description: "Nos pondremos en contacto contigo lo antes posible. Gracias por confiar en nosotros.",
    });
    
    setIsSubmitting(false);
    onOpenChange(false);
    form.reset();
    setCurrentStep(1);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      form.reset();
      setCurrentStep(1);
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-background border border-border shadow-medium p-0">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-serif text-2xl text-foreground">
              Primera Acogida
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="h-8 w-8 rounded-full"
            >
              <X size={18} />
            </Button>
          </div>
          <p className="text-muted-foreground mt-1">
            Completa este formulario y nos pondremos en contacto contigo.
          </p>
        </DialogHeader>

        {/* Progress Indicator */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                      currentStep >= step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.id}
                  </div>
                  <span className="text-xs mt-2 text-center hidden sm:block text-muted-foreground">
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 transition-colors ${
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 pt-4">
            {/* Step 1: Personal Details */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                  Datos Personales
                </h3>
                
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Tu nombre" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Edad</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Tu edad" min="1" max="120" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teléfono</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="600 000 000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Correo electrónico</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="tu@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Step 2: Availability */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                  ¿Cuándo prefieres que te llamemos?
                </h3>
                
                <FormField
                  control={form.control}
                  name="availability"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="grid grid-cols-2 gap-4"
                        >
                          <Label
                            htmlFor="morning"
                            className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 cursor-pointer transition-all ${
                              field.value === "morning"
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-olive-muted"
                            }`}
                          >
                            <RadioGroupItem value="morning" id="morning" className="sr-only" />
                            <span className="text-3xl mb-2">🌅</span>
                            <span className="font-medium text-foreground">Mañana</span>
                            <span className="text-sm text-muted-foreground">9:00 - 14:00</span>
                          </Label>
                          
                          <Label
                            htmlFor="afternoon"
                            className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 cursor-pointer transition-all ${
                              field.value === "afternoon"
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-olive-muted"
                            }`}
                          >
                            <RadioGroupItem value="afternoon" id="afternoon" className="sr-only" />
                            <span className="text-3xl mb-2">🌇</span>
                            <span className="font-medium text-foreground">Tarde</span>
                            <span className="text-sm text-muted-foreground">16:00 - 20:00</span>
                          </Label>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Step 3: Context */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                  Cuéntanos sobre tu situación
                </h3>

                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Motivo del contacto</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un motivo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {reasonOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="situation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe brevemente tu situación</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Puedes contarnos lo que quieras compartir. No hay prisa, estamos aquí para escucharte."
                          className="min-h-[120px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="feeling"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>¿Cómo te sientes hoy?</FormLabel>
                      <FormControl>
                        <div className="flex justify-between gap-2 pt-2">
                          {emotionOptions.map((emotion) => (
                            <button
                              key={emotion.value}
                              type="button"
                              onClick={() => field.onChange(emotion.value)}
                              className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                                field.value === emotion.value
                                  ? "bg-primary/10 scale-110"
                                  : "hover:bg-muted"
                              }`}
                            >
                              <emotion.icon
                                size={32}
                                className={`${
                                  field.value === emotion.value
                                    ? emotion.color
                                    : "text-muted-foreground"
                                } transition-colors`}
                              />
                              <span className="text-xs mt-1 text-muted-foreground">
                                {emotion.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
              {currentStep > 1 ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={prevStep}
                  className="gap-2"
                >
                  <ChevronLeft size={18} />
                  Anterior
                </Button>
              ) : (
                <div />
              )}

              {currentStep < 3 ? (
                <Button
                  type="button"
                  variant="cta"
                  onClick={nextStep}
                  className="gap-2"
                >
                  Siguiente
                  <ChevronRight size={18} />
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="cta"
                  disabled={isSubmitting}
                  className="gap-2"
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send size={18} />
                      Solicitar Acompañamiento
                    </>
                  )}
                </Button>
              )}
            </div>

            {/* Confidentiality Note */}
            {currentStep === 3 && (
              <p className="text-center text-sm text-muted-foreground mt-4">
                🔒 Tus datos son tratados con estricta confidencialidad.
              </p>
            )}
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactFormModal;
