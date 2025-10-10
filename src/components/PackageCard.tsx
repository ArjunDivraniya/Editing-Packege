import { Info, LucideIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface PackageCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  price: string;
  badge?: string;
  onInfoClick: () => void;
  delay?: number;
}

const PackageCard = ({
  icon: Icon,
  title,
  description,
  price,
  badge,
  onInfoClick,
  delay = 0,
}: PackageCardProps) => {
  return (
    <Card
      className="relative glass card-shadow rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {badge && (
        <div className="absolute -top-3 right-4 bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full text-xs font-semibold text-white animate-slide-up">
          ⭐ {badge}
        </div>
      )}
      
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-xl">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        
        <div className="flex-1 space-y-2">
          <h3 className="text-xl font-bold font-poppins text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground font-inter leading-relaxed">{description}</p>
          
          <div className="flex items-center justify-between pt-4">
            <p className="text-2xl font-bold gradient-text font-poppins">{price}</p>
            <Button
              onClick={onInfoClick}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl"
            >
              <Info className="w-4 h-4 mr-1" />
              Details
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PackageCard;
