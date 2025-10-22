import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PortfolioImage } from "@shared/schema";

type ViewStyle = "couples" | "grid" | "sections";

export default function Portfolio() {
  const [viewStyle, setViewStyle] = useState<ViewStyle>("couples");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [sectionTab, setSectionTab] = useState<"bride" | "groom">("bride");

  const { data: portfolioResponse, isLoading } = useQuery<{ success: boolean; images: PortfolioImage[] }>({
    queryKey: ["/api/portfolio"],
  });

  const allImages = portfolioResponse?.images || [];

  // Group images by couple for couple-focused view
  const couplePortfolios = allImages.reduce<
    Record<string, { couple: string; coverImage: string; date: string | null; images: string[] }>
  >((acc, img) => {
    if (!acc[img.coupleName]) {
      acc[img.coupleName] = {
        couple: img.coupleName,
        coverImage: img.isCover === "true" ? img.imageUrl : "",
        date: img.weddingDate,
        images: [],
      };
    }
    if (img.isCover === "true" && !acc[img.coupleName].coverImage) {
      acc[img.coupleName].coverImage = img.imageUrl;
    }
    acc[img.coupleName].images.push(img.imageUrl);
    return acc;
  }, {});

  const couplePortfoliosArray = Object.values(couplePortfolios);

  // Filter for bride/groom sections
  const brideImages = allImages
    .filter((img) => img.category === "bride" || img.category === "both")
    .map((img) => img.imageUrl);

  const groomImages = allImages
    .filter((img) => img.category === "groom" || img.category === "both")
    .map((img) => img.imageUrl);

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Portfolio - YP Studios Wedding Photography</title>
        <meta
          name="description"
          content="Browse our stunning collection of Indian wedding photography. View couple portfolios, ceremony shots, and candid moments captured by YP Studios."
        />
        <meta property="og:title" content="Portfolio - YP Studios Wedding Photography" />
        <meta property="og:description" content="Explore our beautiful wedding photography portfolio" />
      </Helmet>

      <div className="min-h-screen pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground mb-6">
              Our Portfolio
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of beautiful wedding moments, captured with love and artistic vision
            </p>
          </motion.div>

          {/* View Style Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-16"
          >
            <div className="inline-flex rounded-full bg-muted p-1 gap-1">
              <Button
                variant={viewStyle === "couples" ? "default" : "ghost"}
                onClick={() => setViewStyle("couples")}
                data-testid="button-view-couples"
                className="rounded-full px-6"
              >
                Couple Portfolios
              </Button>
              <Button
                variant={viewStyle === "grid" ? "default" : "ghost"}
                onClick={() => setViewStyle("grid")}
                data-testid="button-view-grid"
                className="rounded-full px-6"
              >
                All Photos
              </Button>
              <Button
                variant={viewStyle === "sections" ? "default" : "ghost"}
                onClick={() => setViewStyle("sections")}
                data-testid="button-view-sections"
                className="rounded-full px-6"
              >
                Bride & Groom
              </Button>
            </div>
          </motion.div>

          {/* Content */}
          {isLoading ? (
            <div className="text-center py-20" data-testid="loading-portfolio">
              <p className="text-muted-foreground text-lg">Loading portfolio...</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {viewStyle === "couples" && (
                <motion.div
                  key="couples"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {couplePortfoliosArray.map((portfolio, index) => (
                    <motion.div
                      key={portfolio.couple}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card
                        className="group overflow-hidden cursor-pointer hover-elevate transition-all"
                        onClick={() => openLightbox(portfolio.images, 0)}
                        data-testid={`card-couple-${portfolio.couple.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        <div className="relative aspect-[3/4] overflow-hidden">
                          <img
                            src={portfolio.coverImage}
                            alt={`${portfolio.couple} wedding`}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-6">
                            <h3 className="text-3xl font-serif text-white mb-2 font-light tracking-wide">
                              {portfolio.couple}
                            </h3>
                            <p className="text-white/80 text-sm">{portfolio.date}</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {viewStyle === "grid" && (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
                >
                  {allImages.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="break-inside-avoid"
                    >
                      <div
                        className="relative group cursor-pointer overflow-hidden rounded-lg hover-elevate"
                        onClick={() => openLightbox(allImages.map(img => img.imageUrl), index)}
                        data-testid={`image-grid-${index}`}
                      >
                        <img
                          src={image.imageUrl}
                          alt={`${image.coupleName} wedding photo`}
                          className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {viewStyle === "sections" && (
                <motion.div
                  key="sections"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <Tabs value={sectionTab} onValueChange={(v) => setSectionTab(v as "bride" | "groom")}>
                    <div className="flex justify-center mb-12">
                      <TabsList className="bg-muted">
                        <TabsTrigger value="bride" data-testid="tab-bride" className="px-8">
                          Bride
                        </TabsTrigger>
                        <TabsTrigger value="groom" data-testid="tab-groom" className="px-8">
                          Groom
                        </TabsTrigger>
                      </TabsList>
                    </div>

                    <TabsContent value="bride" className="mt-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {brideImages.map((image, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="aspect-[3/4] relative group cursor-pointer overflow-hidden rounded-lg hover-elevate"
                            onClick={() => openLightbox(brideImages, index)}
                            data-testid={`image-bride-${index}`}
                          >
                            <img
                              src={image}
                              alt={`Bride photo ${index + 1}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                          </motion.div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="groom" className="mt-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {groomImages.map((image, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="aspect-[3/4] relative group cursor-pointer overflow-hidden rounded-lg hover-elevate"
                            onClick={() => openLightbox(groomImages, index)}
                            data-testid={`image-groom-${index}`}
                          >
                            <img
                              src={image}
                              alt={`Groom photo ${index + 1}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                          </motion.div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={lightboxImages.map((src) => ({ src }))}
        styles={{
          container: { backgroundColor: "rgba(0, 0, 0, 0.95)" },
        }}
      />
    </>
  );
}
