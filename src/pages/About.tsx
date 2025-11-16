import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  const values = [
    "Évaluation claire et rapide de votre bien",
    "Solutions adaptées à chaque bien",
    "Accompagnement à toutes les étapes",
    "Expertise en rénovation et réhabilitation",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              À Propos de RS-IMMO
            </h1>
            <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
              Spécialiste de l'achat rapide et de la rénovation immobilière
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Notre Expertise</h2>
                <p className="text-muted-foreground mb-4">
                  RS-IMMO est spécialisé dans la rénovation et la réhabilitation de maisons.
                  Nous proposons un service complet d'achat rapide de biens immobiliers :
                  maisons, appartements, terrains et commerces.
                </p>
                <p className="text-muted-foreground mb-4">
                  Notre engagement : vous proposer une évaluation claire et rapide de votre bien,
                  trouver des solutions adaptées à chaque situation, et faciliter toutes les étapes
                  pour un achat simple et efficace.
                </p>
                <p className="text-muted-foreground">
                  Avec deux bureaux à Metz et F-Merlebach, nous sommes à votre écoute pour tous
                  vos projets immobiliers.
                </p>
              </div>

              <div>
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-2xl font-bold mb-6">Nos Engagements</h3>
                    <div className="space-y-4">
                      {values.map((value, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <p className="text-muted-foreground">{value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Sanak Mehed</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Professionnel de l'immobilier, spécialisé dans l'achat rapide et la rénovation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0667063668" className="text-primary hover:underline text-lg">
                06 67 06 36 68
              </a>
              <span className="hidden sm:inline">•</span>
              <a href="mailto:sanakmehed@gmail.com" className="text-primary hover:underline text-lg">
                sanakmehed@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;