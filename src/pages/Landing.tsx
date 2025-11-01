import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-greenhouse.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/30" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Leaf className="h-12 w-12 text-accent" />
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground">
              Green Haven Nursery
            </h1>
          </div>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Green Haven Nursery is your one-stop destination for vibrant houseplants that bring life to your home. 
            From easy-care succulents to lush ferns, we nurture every plant with love and care.
          </p>
          
          <Link to="/products">
            <Button variant="hero" size="lg" className="gap-2">
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
