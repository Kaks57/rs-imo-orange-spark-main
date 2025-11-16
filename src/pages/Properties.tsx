import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, MapPin, Ruler } from "lucide-react";

interface Property {
  id: string;
  title: string;
  description: string | null;
  price: number;
  location: string;
  surface: number | null;
  rooms: number | null;
  property_type: string;
  images: string[];
}

const Properties = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    fetchProperties();
  }, [filter]);

  const fetchProperties = async () => {
    let query = supabase.from("properties").select("*").order("created_at", { ascending: false });

    if (filter !== "all") {
      query = query.eq("property_type", filter);
    }

    const { data, error } = await query;

    if (!error && data) {
      setProperties(data);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Nos Biens à Vendre</h1>
          <p className="text-muted-foreground mb-6">
            Découvrez notre sélection de maisons, appartements, terrains et commerces
          </p>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Type de bien" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="maison">Maisons</SelectItem>
              <SelectItem value="appartement">Appartements</SelectItem>
              <SelectItem value="terrain">Terrains</SelectItem>
              <SelectItem value="commerce">Commerces</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <Link key={property.id} to={`/property/${property.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                {property.images && property.images[0] && (
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-56 object-cover"
                  />
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{property.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {property.location}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary mb-4">
                    {property.price.toLocaleString()} €
                  </p>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    {property.surface && (
                      <div className="flex items-center gap-1">
                        <Ruler className="h-4 w-4" />
                        {property.surface}m²
                      </div>
                    )}
                    {property.rooms && (
                      <div className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {property.rooms} pièces
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {properties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucune annonce disponible pour le moment</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Properties;