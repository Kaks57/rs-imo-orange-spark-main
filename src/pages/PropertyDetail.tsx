import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Ruler, Building2, Bed, Bath, ArrowLeft, Phone, Mail } from "lucide-react";

interface Property {
  id: string;
  title: string;
  description: string | null;
  price: number;
  location: string;
  surface: number | null;
  rooms: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  property_type: string;
  images: string[];
}

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);

  useEffect(() => {
    if (id) {
      fetchProperty(id);
    }
  }, [id]);

  const fetchProperty = async (propertyId: string) => {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("id", propertyId)
      .single();

    if (!error && data) {
      setProperty(data);
    }
  };

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <Link to="/properties">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux annonces
          </Button>
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {property.images && property.images.length > 0 && (
              <div className="space-y-4">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full rounded-lg object-cover aspect-video"
                />
                {property.images.length > 1 && (
                  <div className="grid grid-cols-3 gap-4">
                    {property.images.slice(1, 4).map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${property.title} ${index + 2}`}
                        className="w-full rounded-lg object-cover aspect-video"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div>
              <h1 className="text-4xl font-bold mb-4">{property.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-6">
                <MapPin className="h-5 w-5" />
                <span className="text-lg">{property.location}</span>
              </div>

              {property.description && (
                <div className="prose max-w-none">
                  <p className="text-muted-foreground">{property.description}</p>
                </div>
              )}
            </div>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Caractéristiques</h3>
                <div className="grid grid-cols-2 gap-4">
                  {property.surface && (
                    <div className="flex items-center gap-2">
                      <Ruler className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Surface</p>
                        <p className="font-semibold">{property.surface} m²</p>
                      </div>
                    </div>
                  )}
                  {property.rooms && (
                    <div className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Pièces</p>
                        <p className="font-semibold">{property.rooms}</p>
                      </div>
                    </div>
                  )}
                  {property.bedrooms && (
                    <div className="flex items-center gap-2">
                      <Bed className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Chambres</p>
                        <p className="font-semibold">{property.bedrooms}</p>
                      </div>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="flex items-center gap-2">
                      <Bath className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Salles de bain</p>
                        <p className="font-semibold">{property.bathrooms}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="pt-6 space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Prix</p>
                  <p className="text-4xl font-bold text-primary">
                    {property.price.toLocaleString()} €
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">Contactez-nous</h3>
                  <a href="tel:0667063668" className="block">
                    <Button className="w-full" size="lg">
                      <Phone className="mr-2 h-4 w-4" />
                      06 67 06 36 68
                    </Button>
                  </a>
                  <a href="mailto:sanakmehed@gmail.com" className="block">
                    <Button variant="outline" className="w-full" size="lg">
                      <Mail className="mr-2 h-4 w-4" />
                      Email
                    </Button>
                  </a>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">Agence</p>
                  <p className="font-semibold">RS-IMMO</p>
                  <p className="text-sm text-muted-foreground">Sanak Mehed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PropertyDetail;