import { useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart, Plant } from "@/contexts/CartContext";
import { toast } from "sonner";
import monsteraImg from "@/assets/plant-monstera.jpg";
import snakeImg from "@/assets/plant-snake.jpg";
import peacelilyImg from "@/assets/plant-peace-lily.jpg";
import aloeImg from "@/assets/plant-aloe.jpg";
import spiderImg from "@/assets/plant-spider.jpg";
import fiddleImg from "@/assets/plant-fiddle.jpg";

const products: Plant[] = [
  { id: "1", name: "Monstera Deliciosa", price: 25, image: monsteraImg, category: "Low Light Plants" },
  { id: "2", name: "Snake Plant", price: 18, image: snakeImg, category: "Easy Care" },
  { id: "3", name: "Peace Lily", price: 22, image: peacelilyImg, category: "Air Purifiers" },
  { id: "4", name: "Aloe Vera", price: 15, image: aloeImg, category: "Easy Care" },
  { id: "5", name: "Spider Plant", price: 12, image: spiderImg, category: "Air Purifiers" },
  { id: "6", name: "Fiddle Leaf Fig", price: 30, image: fiddleImg, category: "Low Light Plants" },
];

const categories = ["All", "Low Light Plants", "Air Purifiers", "Easy Care"];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart, isInCart } = useCart();

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (plant: Plant) => {
    addToCart(plant);
    toast.success(`${plant.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Our Plant Collection</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of houseplants, perfect for every home and skill level.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "secondary"}
              className="cursor-pointer px-4 py-2 transition-smooth hover:scale-105"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((plant, index) => (
            <Card
              key={plant.id}
              className="overflow-hidden bg-gradient-card shadow-soft hover:shadow-hover transition-smooth animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover hover:scale-110 transition-smooth"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg text-foreground">{plant.name}</CardTitle>
                  <Badge variant="secondary">${plant.price}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{plant.category}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button
                  className="w-full"
                  onClick={() => handleAddToCart(plant)}
                  disabled={isInCart(plant.id)}
                >
                  {isInCart(plant.id) ? "Added to Cart" : "Add to Cart"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;
