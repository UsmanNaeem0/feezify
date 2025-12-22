import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ChevronLeft, Loader2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useProducts, useCategories } from "@/lib/api";
import faceCreamImg from "@assets/generated_images/Luxury_face_cream_jar_8c6c95d9.png";
import serumImg from "@assets/generated_images/Honey_serum_bottle_50b3d3cc.png";
import lotionImg from "@assets/generated_images/Body_lotion_bottle_ad422846.png";
import maskImg from "@assets/generated_images/Honey_mask_jar_16eeb523.png";

const productImages: Record<string, string> = {
  "Milk & Honey Face Cream": faceCreamImg,
  "Golden Honey Serum": serumImg,
  "Nourishing Body Lotion": lotionImg,
  "Honey Glow Mask": maskImg,
};

export default function CategoryProducts() {
  const [match, params] = useRoute("/category/:slug");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { data: allProducts, isLoading: productsLoading } = useProducts();
  const { data: categories, isLoading: categoriesLoading } = useCategories();

  if (!match) return null;

  const category = categories?.find((c) => c.slug === params?.slug);
  const filteredProducts = allProducts?.filter((p) => p.category === params?.slug) || [];

  const isLoading = productsLoading || categoriesLoading;

  if (isLoading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-secondary/20 to-background">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
        <Footer />
      </>
    );
  }

  if (!category) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Category Not Found</h1>
            <p className="text-muted-foreground mb-8">The category you're looking for doesn't exist.</p>
            <Link href="/#shop">
              <Button className="bg-gradient-to-r from-primary to-amber-400 text-primary-foreground">Back to Shop</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main ref={ref} className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-10 w-40 h-40 bg-amber-400/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="mb-12"
          >
            <Link href="/#shop">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground" data-testid="button-back-to-shop">
                <ChevronLeft className="w-4 h-4" />
                Back to Shop
              </Button>
            </Link>
          </motion.div>

          {/* Category Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Collection</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-4" data-testid={`text-category-title-${params?.slug}`}>
              {category.name}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid={`text-category-description-${params?.slug}`}>
              {category.description}
            </p>
          </motion.div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/product/${product.id}`} data-testid={`link-product-${product.id}`}>
                    <Card className="group hover-elevate active-elevate-2 transition-all duration-300 overflow-hidden h-full flex flex-col cursor-pointer" data-testid={`card-product-${product.id}`}>
                      <CardHeader className="p-0 relative overflow-hidden">
                        <div className="relative aspect-square overflow-hidden bg-secondary/30">
                          <img
                            src={productImages[product.name] || faceCreamImg}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            data-testid={`img-product-${product.id}`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        {product.originalPrice && (
                          <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground" data-testid={`badge-sale-${product.id}`}>
                            Sale
                          </Badge>
                        )}
                      </CardHeader>
                      <CardContent className="p-4 md:p-6 flex-1">
                        <h3 className="font-serif text-lg md:text-xl font-semibold text-foreground mb-2 line-clamp-2" data-testid={`text-product-name-${product.id}`}>
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2" data-testid={`text-product-description-${product.id}`}>
                          {product.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-lg text-primary" data-testid={`text-product-price-${product.id}`}>
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through" data-testid={`text-product-original-price-${product.id}`}>
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 md:p-6 pt-0">
                        <Button
                          className="w-full bg-gradient-to-r from-primary to-amber-400 hover:from-amber-400 hover:to-primary text-primary-foreground transition-all duration-300"
                          data-testid={`button-add-to-cart-${product.id}`}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                      </CardFooter>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20" data-testid="empty-products">
              <p className="text-muted-foreground text-lg">No products in this category yet.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
