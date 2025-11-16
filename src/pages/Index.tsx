import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Home, MapPin, Store, ChevronRight } from "lucide-react";

interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  surface: number | null;
  rooms: number | null;
  images: string[];
}

interface Project {
  id: string;
  title: string;
  location: string | null;
  images: string[];
}

const Index = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetchProperties();
    fetchProjects();
  }, []);

  const fetchProperties = async () => {
    const { data } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6);

    if (data) setProperties(data);
  };

  const fetchProjects = async () => {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6);

    if (data) setProjects(data);
  };

  const services = [
    {
      icon: Home,
      title: "Maisons",
      description: "Large sélection de maisons individuelles",
    },
    {
      icon: Building2,
      title: "Appartements",
      description: "Appartements dans les meilleurs quartiers",
    },
    {
      icon: MapPin,
      title: "Terrains",
      description: "Terrains constructibles et viabilisés",
    },
    {
      icon: Store,
      title: "Commerces",
      description: "Locaux commerciaux et professionnels",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/90 to-primary py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Achat Rapide de Biens
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Nous nous engageons à vous proposer une évaluation claire et rapide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/properties">
              <Button size="lg" variant="secondary" className="text-lg">
                Voir nos annonces
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="tel:0667063668">
              <Button size="lg" variant="outline" className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                06 67 06 36 68
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Nos Services
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Biens à Vendre</h2>
            <Link to="/properties">
              <Button variant="outline">
                Voir tout
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <Link key={property.id} to={`/property/${property.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                  {property.images && property.images[0] && (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <CardHeader>
                    <CardTitle className="text-lg">{property.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{property.location}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-primary mb-2">
                      {property.price.toLocaleString()} €
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {property.surface && `${property.surface}m² • `}
                      {property.rooms && `${property.rooms} pièces`}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {properties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Aucune annonce disponible pour le moment
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section id="realisations" className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Nos Réalisations</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link key={project.id} to={`/project/${project.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                  {project.images && project.images[0] && (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-56 object-cover"
                    />
                  )}
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    {project.location && (
                      <p className="text-sm text-muted-foreground">{project.location}</p>
                    )}
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Aucune réalisation disponible pour le moment
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à vendre votre bien ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Nous facilitons toutes les étapes pour un achat simple et efficace
          </p>
          <a href="tel:0667063668">
            <Button size="lg" variant="secondary" className="text-lg">
              Contactez-nous maintenant
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;