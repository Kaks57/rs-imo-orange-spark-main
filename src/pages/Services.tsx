import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Building2, MapPin, Store, Hammer, TrendingUp, Clock, Users } from "lucide-react";

const Services = () => {
  const propertyTypes = [
    {
      icon: Home,
      title: "Maisons",
      description: "Achat rapide de maisons individuelles, avec ou sans travaux. Nous évaluons votre bien rapidement et vous proposons une offre adaptée.",
    },
    {
      icon: Building2,
      title: "Appartements",
      description: "Achat d'appartements dans tous types de résidences. Nous vous accompagnons pour une transaction simple et rapide.",
    },
    {
      icon: MapPin,
      title: "Terrains",
      description: "Acquisition de terrains constructibles ou non. Nous étudions tous les projets et vous proposons la meilleure solution.",
    },
    {
      icon: Store,
      title: "Commerces",
      description: "Achat de locaux commerciaux et professionnels. Nous évaluons votre bien en fonction de son potentiel.",
    },
  ];

  const advantages = [
    {
      icon: Clock,
      title: "Rapidité",
      description: "Évaluation et offre sous 48h",
    },
    {
      icon: TrendingUp,
      title: "Expertise",
      description: "Spécialistes de la rénovation",
    },
    {
      icon: Users,
      title: "Accompagnement",
      description: "Suivi personnalisé à chaque étape",
    },
    {
      icon: Hammer,
      title: "Tous états",
      description: "Nous achetons même avec travaux",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nos Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Achat rapide de tous types de biens immobiliers
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Types de Biens
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {propertyTypes.map((type, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <type.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{type.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{type.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Nos Avantages
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {advantages.map((advantage, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <advantage.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                    <p className="text-muted-foreground">{advantage.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">
                Comment ça marche ?
              </h2>
              <div className="space-y-8 text-left">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Contact</h3>
                    <p className="text-muted-foreground">
                      Contactez-nous par téléphone ou email pour nous parler de votre bien
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Évaluation</h3>
                    <p className="text-muted-foreground">
                      Nous visitons votre bien et vous proposons une évaluation claire et rapide
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Offre</h3>
                    <p className="text-muted-foreground">
                      Nous vous faisons une offre adaptée à votre situation sous 48h
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Transaction</h3>
                    <p className="text-muted-foreground">
                      Nous facilitons toutes les étapes pour un achat simple et efficace
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a href="tel:0667063668">
                  <Button size="lg" className="text-lg">
                    Contactez-nous maintenant
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;