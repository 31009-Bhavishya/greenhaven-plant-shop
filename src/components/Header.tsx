import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Leaf } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";

const Header = () => {
  const { getCartCount } = useCart();
  const location = useLocation();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md shadow-soft">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <Leaf className="h-6 w-6 text-primary group-hover:scale-110 transition-smooth" />
          <span className="text-xl font-bold text-foreground">Green Haven Nursery</span>
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link
            to="/products"
            className={`text-sm font-medium transition-smooth hover:text-primary ${
              location.pathname === "/products" ? "text-primary" : "text-foreground"
            }`}
          >
            Shop
          </Link>
          <Link
            to="/cart"
            className="relative group"
          >
            <ShoppingCart className="h-6 w-6 text-foreground group-hover:text-primary transition-smooth" />
            {cartCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs animate-scale-in"
              >
                {cartCount}
              </Badge>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
