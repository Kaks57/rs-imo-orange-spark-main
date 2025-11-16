import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-primary flex items-center justify-center text-background font-bold text-xl">
                R-S
              </div>
              <div>
                <div className="font-bold text-xl">RS-IMMO</div>
                <div className="text-xs text-muted-foreground">
                  Maison · Appartement · Terrain · Commerce
                </div>
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <Link to="/properties" className="hover:text-primary transition-colors">
              Annonces
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors">
              À propos
            </Link>
            <Link to="/services" className="hover:text-primary transition-colors">
              Services
            </Link>
            <a href="tel:0667063668">
              <Button variant="default" size="sm">
                <Phone className="mr-2 h-4 w-4" />
                Contact
              </Button>
            </a>
          </div>

          <div className="md:hidden">
            <a href="tel:0667063668">
              <Button variant="default" size="sm">
                <Phone className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;