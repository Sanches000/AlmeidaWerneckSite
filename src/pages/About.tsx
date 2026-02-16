import { Card, CardContent } from "@/components/ui/card";
import { Target, Award, Users, TrendingUp } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Missão",
      description:
        "Fornecer artefatos de borracha de alta qualidade, atendendo as necessidades específicas de cada cliente com excelência técnica.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Visão",
      description:
        "Ser referência nacional em soluções técnicas de borracha, reconhecida pela qualidade e inovação.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Valores",
      description:
        "Compromisso com qualidade, integridade nas relações, inovação contínua e sustentabilidade.",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Crescimento",
      description:
        "Evolução constante através de investimentos em tecnologia e capacitação técnica.",
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
              Sobre a Almeida & Werneck
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Tradição e inovação em artefatos de borracha
            </p>
          </div>

          {/* History Section */}
          <section className="mb-20">
            <Card className="border-border">
              <CardContent className="pt-8">
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-6">
                  Nossa História
                </h2>
                <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                  <p>
                    Fundada em 2005, a <strong className="text-foreground">Almeida & Werneck Ltda</strong> nasceu da
                    visão de oferecer ao mercado industrial brasileiro artefatos
                    de borracha de alta qualidade técnica, combinando tradição
                    artesanal com processos modernos de manufatura.
                  </p>
                  <p>
                    Ao longo de mais de 15 anos de atuação, conquistamos a
                    confiança de indústrias de diversos setores, desde
                    automotivo até alimentício, fornecendo soluções
                    personalizadas que atendem os mais rigorosos padrões de
                    qualidade e segurança.
                  </p>
                  <p>
                    Nossa trajetória é marcada pelo investimento contínuo em
                    tecnologia, capacitação de equipe e desenvolvimento de novos
                    produtos, sempre mantendo o compromisso com a excelência e a
                    satisfação dos nossos clientes.
                  </p>
                  <p>
                    Hoje, somos reconhecidos no mercado pela precisão técnica,
                    agilidade no atendimento e capacidade de desenvolver
                    soluções sob medida para desafios específicos de cada
                    cliente.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Values Section */}
          <section>
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                Nossos Valores
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Princípios que guiam nosso trabalho
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-border hover:border-primary transition-colors duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="text-primary mb-4">{value.icon}</div>
                    <h3 className="font-heading font-semibold text-xl mb-3">
                      {value.title}
                    </h3>
                    <p className="font-body text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
