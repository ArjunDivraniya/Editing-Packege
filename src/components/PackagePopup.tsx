import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { ExternalLink } from "lucide-react";

interface PackagePopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  details: string[];
  note: string;
  whatsappLink: string;
}

const PackagePopup = ({ isOpen, onClose, title, details, note, whatsappLink }: PackagePopupProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass border-border/50 rounded-3xl max-w-md animate-slide-up">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-poppins gradient-text">{title}</DialogTitle>
          <DialogDescription className="text-muted-foreground font-inter pt-2">
            Package details and information
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">What's Included</h4>
            <ul className="space-y-2">
              {details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Note */}
          <div className="bg-muted/30 rounded-xl p-4 border border-border/30">
            <p className="text-sm text-muted-foreground font-inter">
              <span className="font-semibold text-foreground">Note:</span> {note}
            </p>
          </div>
          
          {/* CTA */}
          <Button
            onClick={() => window.open(whatsappLink, "_blank")}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white font-semibold py-6 rounded-xl"
          >
            Request This Edit
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PackagePopup;
