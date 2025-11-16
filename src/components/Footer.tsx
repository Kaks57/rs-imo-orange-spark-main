import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary flex items-center justify-center text-background font-bold">
                R-S
              </div>
              <div>
                <div className="font-bold text-lg">RS-IMMO</div>
                <div className="text-xs text-muted-foreground">Sanak Mehed</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Achat rapide de biens immobiliers : maisons, appartements, terrains et commerces.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <a href="tel:0667063668" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                06 67 06 36 68
              </a>
              <a href="mailto:sanakmehed@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                sanakmehed@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Nos Bureaux</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                <div>
                  <p>2 rue des Fougères</p>
                  <p>57070 Metz</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                <div>
                  <p>11 rue de Metz</p>
                  <p>57800 F-Merlebach</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} RS-IMMO. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;