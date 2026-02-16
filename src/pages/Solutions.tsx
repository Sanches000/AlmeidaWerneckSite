import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Lightbulb,
  Wrench,
  Factory,
  CheckCircle2,
  ClipboardCheck,
  Truck,
} from "lucide-react";

const Solutions = () => {
  const process = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "1. Análise de Necessidade",
      description:
        "Reunião técnica para entender detalhadamente sua aplicação e requisitos específicos.",
    },
    {
      icon: <ClipboardCheck className="h-8 w-8" />,
      title: "2. Desenvolvimento",
      description:
        "Elaboração do projeto técnico com especificação de compostos e dimensionamento preciso.",
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "3. Prototipagem",
      description:
        "Confecção de protótipo para validação técnica e ajustes necessários antes da produção.",
    },
    {
      icon: <Factory className="h-8 w-8" />,
      title: "4. Produção",
      description:
        "Fabricação com controle de qualidade rigoroso em todas as etapas do processo.",
    },
    {
      icon: <CheckCircle2 className="h-8 w-8" />,
      title: "5. Validação",
      description:
        "Testes de conformidade e certificação de que o produto atende todas as especificações.",
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: "6. Entrega",
      description:
        "Logística eficiente e suporte técnico contínuo para garantir sua satisfação.",
    },
  ];

  const benefits = [
    "Redução de custos com soluções otimizadas",
    "Aumento da vida útil dos componentes",
    "Melhoria da eficiência operacional",
    "Suporte técnico especializado",
    "Flexibilidade de produção",
    "Conformidade com normas técnicas",
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
              Soluções Personalizadas
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Desenvolvemos produtos sob medida para atender suas necessidades
              específicas
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-20">
            <Card className="border-border">
              <CardContent className="pt-8">
                <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                  <p>
                    Na <strong className="text-foreground">Almeida & Werneck</strong>, entendemos que cada
                    aplicação industrial possui características únicas. Por
                    isso, oferecemos um serviço completo de desenvolvimento de
                    artefatos de borracha personalizados, desde o conceito até a
                    produção em série.
                  </p>
                  <p>
                    Nossa equipe técnica possui vasta experiência em diversos
                    segmentos industriais e trabalha em conjunto com você para
                    criar soluções que realmente atendam suas necessidades
                    específicas de desempenho, durabilidade e custo.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Process Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                Nosso Processo
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Do conceito à entrega: transparência em cada etapa
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((step, index) => (
                <Card
                  key={index}
                  className="border-border hover:border-primary transition-colors duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="text-primary mb-4">{step.icon}</div>
                    <h3 className="font-heading font-semibold text-lg mb-3">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-20">
            <div className="bg-secondary rounded-lg p-8 md:p-12">
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-8 text-center">
                Vantagens das Soluções Personalizadas
              </h2>
              <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <p className="font-body text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section>
            <Card className="bg-primary text-primary-foreground border-primary">
              <CardContent className="pt-8 text-center">
                <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                  Vamos desenvolver sua solução?
                </h2>
                <p className="font-body text-lg text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
                  Entre em contato com nossa equipe técnica e conte-nos sobre
                  seu desafio. Estamos prontos para criar a solução ideal.
                </p>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="font-body"
                >
                  <Link to="/contato">Solicitar Orçamento</Link>
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
