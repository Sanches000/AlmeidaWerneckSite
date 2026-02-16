import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  CheckCircle2,
  Award,
  ClipboardCheck,
  Target,
  Microscope,
} from "lucide-react";

const Quality = () => {
  const standards = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Controle de Matéria-Prima",
      description:
        "Seleção rigorosa de fornecedores e análise técnica de todos os compostos de borracha utilizados na produção.",
    },
    {
      icon: <ClipboardCheck className="h-8 w-8" />,
      title: "Inspeção de Processo",
      description:
        "Monitoramento contínuo durante todas as etapas de fabricação, garantindo conformidade com especificações técnicas.",
    },
    {
      icon: <Microscope className="h-8 w-8" />,
      title: "Testes Laboratoriais",
      description:
        "Laboratório equipado para ensaios de dureza, tração, envelhecimento e resistência química dos materiais.",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Controle Dimensional",
      description:
        "Verificação precisa de medidas e tolerâncias utilizando equipamentos calibrados e certificados.",
    },
    {
      icon: <CheckCircle2 className="h-8 w-8" />,
      title: "Inspeção Final",
      description:
        "Verificação completa do produto acabado antes da liberação, assegurando total conformidade com o pedido.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Rastreabilidade",
      description:
        "Sistema de identificação que permite rastrear cada lote produzido, garantindo total controle de qualidade.",
    },
  ];

  const certifications = [
    "Certificações técnicas específicas por produto",
    "Laudos técnicos de conformidade",
    "Certificados de análise química",
    "Relatórios de inspeção dimensional",
    "Certificados de calibração de equipamentos",
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary mb-4">
              Controle de Qualidade
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Compromisso com excelência em cada etapa do processo produtivo
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-20">
            <Card className="border-border">
              <CardContent className="pt-8">
                <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                  <p>
                    A qualidade é o pilar fundamental da{" "}
                    <strong className="text-foreground">Almeida & Werneck</strong>. Implementamos um sistema
                    rigoroso de controle de qualidade que abrange desde a
                    seleção de matérias-primas até a inspeção final dos produtos
                    acabados.
                  </p>
                  <p>
                    Nosso compromisso é garantir que cada artefato de borracha
                    entregue aos nossos clientes atenda não apenas as
                    especificações técnicas acordadas, mas supere as expectativas
                    de desempenho e durabilidade.
                  </p>
                  <p>
                    Investimos continuamente em tecnologia, capacitação de equipe
                    e processos para manter os mais altos padrões de qualidade
                    exigidos pela indústria moderna.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Quality Standards Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                Nossos Padrões de Qualidade
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Controle em cada etapa do processo
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {standards.map((standard, index) => (
                <Card
                  key={index}
                  className="border-border hover:border-primary transition-colors duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="text-primary mb-4">{standard.icon}</div>
                    <h3 className="font-heading font-semibold text-lg mb-3">
                      {standard.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {standard.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Certifications Section */}
          <section className="mb-20">
            <div className="bg-secondary rounded-lg p-8 md:p-12">
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-8 text-center">
                Nossas garantias de qualidade
              </h2>
              <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Award className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <p className="font-body text-foreground">{cert}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Commitment Section */}
          <section>
            <Card className="bg-primary text-primary-foreground border-primary">
              <CardContent className="pt-8 text-center">
                <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                  Nosso Compromisso
                </h2>
                <p className="font-body text-lg text-primary-foreground/90 max-w-3xl mx-auto">
                  Trabalhamos incansavelmente para garantir que cada produto que
                  sai de nossa fábrica atenda aos mais rigorosos padrões de
                  qualidade, proporcionando confiabilidade e durabilidade para
                  suas operações industriais.
                </p>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Quality;
