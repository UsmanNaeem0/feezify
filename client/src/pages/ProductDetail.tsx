import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, ChevronLeft, Loader2, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useFeaturedProducts } from "@/lib/api";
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

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { data: allProducts, isLoading, error } = useFeaturedProducts();

  if (!match) return null;

  const product = allProducts?.find((p) => p.id === params?.id);

  if (isLoading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-background">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-background py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Link href="/#products">
              <Button className="bg-gradient-to-r from-primary to-amber-400">Back to Products</Button>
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
      <main ref={ref} className="min-h-screen bg-background py-12 md:py-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link href="/#products">
              <Button variant="ghost" className="gap-2" data-testid="button-back-to-products">
                <ChevronLeft className="w-4 h-4" />
                Back to Products
              </Button>
            </Link>
          </motion.div>

          {/* Product Container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <Card className="overflow-hidden" data-testid={`product-image-card-${product.id}`}>
                <div className="relative aspect-square bg-secondary/30 overflow-hidden">
                  <img
                    src={productImages[product.name] || faceCreamImg}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    data-testid={`img-product-detail-${product.id}`}
                  />
                  {product.originalPrice && (
                    <Badge className="absolute top-6 right-6 bg-primary text-primary-foreground text-lg px-4 py-2" data-testid={`badge-sale-detail-${product.id}`}>
                      Sale
                    </Badge>
                  )}
                </div>
              </Card>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-between"
            >
              {/* Category */}
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-wider" data-testid={`text-product-category-${product.id}`}>
                  {product.category}
                </span>

                {/* Title */}
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6" data-testid={`text-product-title-${product.id}`}>
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" data-testid={`star-${product.id}-${i}`} />
                  ))}
                  <span className="text-muted-foreground text-sm ml-2">(47 reviews)</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-4xl font-bold text-primary" data-testid={`text-price-detail-${product.id}`}>
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-2xl text-muted-foreground line-through" data-testid={`text-original-price-detail-${product.id}`}>
                      ${product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-lg leading-relaxed mb-8" data-testid={`text-description-detail-${product.id}`}>
                  {product.description}
                </p>

                {/* Features */}
                <Card className="bg-card/50 border-primary/20 mb-8" data-testid={`features-card-${product.id}`}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Why You'll Love It</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex gap-3">
                        <span className="text-primary">✓</span>
                        <span>100% natural and organic ingredients</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary">✓</span>
                        <span>Luxurious texture that feels amazing on skin</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary">✓</span>
                        <span>Fast-absorbing and non-greasy formula</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-primary">✓</span>
                        <span>Dermatologist-tested and cruelty-free</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Add to Cart Button */}
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-amber-400 hover:from-amber-400 hover:to-primary text-primary-foreground py-6 text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                data-testid={`button-add-to-cart-detail-${product.id}`}
              >
                <ShoppingCart className="w-5 h-5 mr-3" />
                Add to Cart
              </Button>
            </motion.div>
          </motion.div>

          {/* Additional Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <Card data-testid="card-shipping">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9-4v4m4-4v4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over $50</p>
              </CardContent>
            </Card>

            <Card data-testid="card-returns">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-foreground mb-2">30-Day Returns</h3>
                <p className="text-sm text-muted-foreground">Hassle-free returns policy</p>
              </CardContent>
            </Card>

            <Card data-testid="card-support">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5-4a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Expert Support</h3>
                <p className="text-sm text-muted-foreground">Help with any questions</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
