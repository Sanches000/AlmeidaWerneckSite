import { Card, CardContent } from "@/components/ui/card";
import vedacao from "@/assets/vedação.png";
import automotiva from "@/assets/automotiva.png";
import coxim from "@/assets/coxins.png";
import diversos from "@/assets/diversos.png";
import protetores from "@/assets/protetores.png";
import moveleira from "@/assets/roldana.png";

const Products = () => {
  const products = [
    {
      image: vedacao,
      title: "Vedações e Juntas",
      description:
        "Anéis de vedação, juntas de borracha e retentores para diversas aplicações industriais. Produtos desenvolvidos para garantir estanqueidade e durabilidade.",
      specifications: [
        "Diversos compostos de borracha",
        "Resistência a temperatura e pressão",
        "Conformidade com normas técnicas",
        "Produção sob medida",
      ],
    },
    {
      image: automotiva,
      title: "Linha automotiva",
      description:
        "Soluções diversas para a sua necessidade em linha automotiva. ",
      specifications: [
        "Alta resistência à abrasão",
        "Flexibilidade mantida em diferentes temperaturas",
        "Reforço têxtil ou metálico",
        "Diversas pressões de trabalho",
      ],
    },
    {
      image: coxim,
      title: "Linha de Coxins",
      description:
        "Diversos tamanhos e modelos de coxins, com foco em soluções específicas para cada caso.",
      specifications: [
        "Diferentes durezas shore",
        "Eixo metálico integrado",
        "Balanceamento preciso",
        "Baixo nível de ruído",
      ],
    },
    {
      image: protetores,
      title: "Linha de Protetores",
      description:
        "Tamanhos e resistências variadas, conforme a necessidade de cada situação",
      specifications: [
        "Perfis personalizados",
        "Diferentes compostos",
        "Alta precisão dimensional",
        "Vulcanização contínua",
      ],
    },
    {
      image: moveleira,
      title: "Linha Moveleira",
      description:
        "Fabricação de roldanas, sapatas, revestimento de roletes, cilindros e superfícies. Proteção contra desgaste e melhoria de atrito.",
      specifications: [
        "Diversas durezas",
        "Aplicação por vulcanização",
        "Retificação de acabamento",
        "Análise de aplicação",
      ],
    },
        {
      image: diversos,
      title: "Peças Técnicas Moldadas",
      description:
        "Componentes de borracha moldados sob especificação para aplicações específicas. Do protótipo à produção em série.",
      specifications: [
        "Desenvolvimento de projeto",
        "Ferramental próprio",
        "Compostos especiais",
        "Controle dimensional rigoroso",
      ],
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
              Nossos Produtos
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Soluções técnicas em artefatos de borracha para indústrias que
              exigem precisão e qualidade
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card
                key={index}
                className="border-border hover:border-primary transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="font-heading font-bold text-xl text-primary mb-3">
                    {product.title}
                  </h3>
                  <p className="font-body text-muted-foreground mb-4 text-sm">
                    {product.description}
                  </p>
                  <div className="border-t border-border pt-4">
                    <h4 className="font-body font-semibold text-sm mb-2">
                      Especificações:
                    </h4>
                    <ul className="space-y-1">
                      {product.specifications.map((spec, specIndex) => (
                        <li
                          key={specIndex}
                          className="font-body text-xs text-muted-foreground flex items-start"
                        >
                          <span className="text-primary mr-2">•</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-secondary rounded-lg p-8">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-4">
              Não encontrou o que procura?
            </h2>
            <p className="font-body text-muted-foreground mb-6">
              Desenvolvemos produtos personalizados sob medida para sua
              necessidade específica
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
