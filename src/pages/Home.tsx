import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Shield, Wrench } from "lucide-react";
import heroImage from "@/assets/hero-factory.jpg";
import moveleira from "@/assets/roldana.png";
import vedacao from "@/assets/vedação.png";
import diversos from "@/assets/diversos.png";

const Home = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Qualidade Certificada",
      description: "Produtos com certificações técnicas e controle rigoroso",
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Soluções Personalizadas",
      description: "Desenvolvimento de produtos sob medida para sua necessidade",
    },
    {
      icon: <CheckCircle2 className="h-8 w-8" />,
      title: "Experiência Comprovada",
      description: "Mais de 15 anos no mercado de artefatos de borracha",
    },
  ];

  const products = [
    { image: moveleira, title: "Linha Moveleira", path: "/produtos" },
    { image: vedacao, title: "Vedações", path: "/produtos" },
    { image: diversos, title: "Desenvolva seu Produto", path: "/produtos" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-secondary py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6 animate-fade-in">
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-primary leading-tight">
                Excelência em artefatos de borracha desde 2005
              </h1>
              <p className="font-body text-lg text-muted-foreground">
                Soluções técnicas de alta precisão para indústrias que exigem
                qualidade e confiabilidade.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="font-body">
                  <Link to="https://portfolio-aw-gamma.vercel.app">Ver Portfólio</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="font-body">
                  <Link to="/contato">Fale Conosco</Link>
                </Button>
              </div>
            </div>
            <div className="animate-fade-in">
              <img
                src={heroImage}
                alt="Fábrica de artefatos de borracha Almeida & Werneck"
                className="rounded-lg industrial-shadow w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                Por que escolher a Almeida & Werneck?
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Compromisso com excelência e inovação
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="border-border hover:border-primary transition-colors duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="text-primary mb-4">{feature.icon}</div>
                    <h3 className="font-heading font-semibold text-xl mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-body text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                Nossos Produtos
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Soluções técnicas para diversas aplicações industriais
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <Link
                  key={index}
                  to={product.path}
                  className="group block"
                >
                  <Card className="overflow-hidden border-border hover:border-primary transition-all duration-300 hover:scale-105">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <CardContent className="py-4">
                      <h3 className="font-heading font-semibold text-lg text-center">
                        {product.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild size="lg" variant="outline" className="font-body">
                <Link to="/produtos">Ver Todos os Produtos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-heading font-bold text-3xl md:text-4xl">
              Pronto para uma solução sob medida?
            </h2>
            <p className="font-body text-lg text-primary-foreground/80">
              Nossa equipe técnica está pronta para desenvolver a solução ideal
              para suas necessidades específicas.
            </p>
            <Button asChild size="lg" variant="secondary" className="font-body">
              <Link to="/contato">Entre em Contato</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
