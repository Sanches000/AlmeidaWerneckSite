import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send to backend
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });

    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Endereço",
      content: "Rua Carlos de Laet, 3487 \nCuritiba, PR - CEP 81650-040",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Telefone",
      content: "(41) 3226-9052\n(41) 99944-3014\n(41) 98433-3638",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "E-mail",
      content: "atendimento@almeidawerneck.com.br",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Horário",
      content: "Segunda a Quinta: 8h às 17h\nSexta: 08h às 16h",
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
              Entre em Contato
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Estamos prontos para atender suas necessidades e desenvolver
              soluções personalizadas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <Card className="border-border">
              <CardContent className="pt-6">
                <h2 className="font-heading font-bold text-2xl text-primary mb-6">
                  Envie sua Mensagem
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="font-body">
                      Nome *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="font-body"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="font-body">
                      E-mail *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="font-body"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="font-body">
                      Telefone
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="font-body"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="font-body">
                      Mensagem *
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="font-body min-h-[150px]"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full font-body">
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="text-primary flex-shrink-0">{info.icon}</div>
                      <div>
                        <h3 className="font-heading font-semibold text-lg mb-2">
                          {info.title}
                        </h3>
                        <p className="font-body text-muted-foreground whitespace-pre-line text-sm">
                          {info.content}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Map Section */}
          <section>
          <Card className="border-border overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.360229719841!2d-49.24003542382484!3d-25.493029977521594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dcfadc0c15c229%3A0x3a037b0b608dff2e!2sAW%20Almeida%20%26%20Werneck%20Ind%C3%BAstria%20de%20Artefatos%20de%20Borracha!5e0!3m2!1spt-BR!2sbr!4v1771004328047!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Almeida & Werneck"
                />
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;
