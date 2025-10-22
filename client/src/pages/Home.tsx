import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowDown, Star, Camera, Heart, Award } from "lucide-react";
import { Helmet } from "react-helmet-async";
import type { Testimonial, PortfolioImage } from "@shared/schema";

import heroImage from "@assets/stock_images/cinematic_wedding_vi_f4fda516.jpg";
import heroVideo from "@assets/videos/hero-video.mp4";

const features = [
  {
    icon: Camera,
    title: "Professional Excellence",
    description: "Award-winning photographers with years of experience in Indian weddings",
  },
  {
    icon: Heart,
    title: "Emotional Storytelling",
    description:
      "We capture not just moments, but the emotions and connections that make them special",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "State-of-the-art equipment and editing for images that last a lifetime",
  },
];

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { data: portfolioResponse, isLoading: portfolioLoading } = useQuery<{
    success: boolean;
    images: PortfolioImage[];
  }>({
    queryKey: ["/api/portfolio"],
  });

  const { data: testimonialsResponse, isLoading: testimonialsLoading } = useQuery<{
    success: boolean;
    testimonials: Testimonial[];
  }>({
    queryKey: ["/api/testimonials"],
  });

  const featuredWorks =
    portfolioResponse?.images.filter((img) => img.isCover === "true").slice(0, 6) || [];

  const testimonials = testimonialsResponse?.testimonials || [];

  // Video ref for mobile autoplay
  const videoRef = useRef<HTMLVideoElement>(null);

  // Force video to play on mobile devices
  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          // Attempt to play the video
          await videoRef.current.play();
        } catch (error) {
          // Autoplay was prevented, video will show poster image
          console.log("Autoplay prevented:", error);
        }
      }
    };

    playVideo();
  }, []);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <>
      <Helmet>
        <title>YP Studios - Premier Indian Wedding Photography</title>
        <meta
          name="description"
          content="YP Studios specializes in capturing beautiful Indian wedding moments. Professional photography and videography services for your special day."
        />
        <meta property="og:title" content="YP Studios - Premier Indian Wedding Photography" />
        <meta
          property="og:description"
          content="Capturing timeless moments of love and celebration with artistic excellence."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
            poster={heroImage}
            // @ts-ignore - webkit-playsinline is needed for older iOS devices
            webkit-playsinline="true"
          >
            <source src={heroVideo} type="video/mp4" />
            {/* Fallback to image if video doesn't load */}
            <img src={heroImage} alt="Wedding celebration" className="w-full h-full object-cover" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-white tracking-tight mb-6">
              Capturing Forever
            </h1>
            <p className="text-lg md:text-2xl text-white/90 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
              Timeless wedding photography that tells your unique love story
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/portfolio">
                <Button
                  size="lg"
                  data-testid="button-view-portfolio"
                  className="rounded-full px-8 py-6 text-base"
                >
                  View Our Portfolio
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  data-testid="button-get-quote"
                  className="rounded-full px-8 py-6 text-base bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                >
                  Get a Quote
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={scrollToContent}
          data-testid="button-scroll-down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/80 hover:text-white transition-colors"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ArrowDown className="h-8 w-8" />
          </motion.div>
        </motion.button>
      </section>

      {/* Introduction Section */}
      <section className="py-24 md:py-32 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-6">
                Your Story, Our Passion
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At YP Studios, we believe every wedding is a unique celebration of love. Our mission
                is to capture the essence of your special day with artistic vision and heartfelt
                authenticity, creating memories that will be cherished for generations.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.2}>
                <Card
                  className="p-8 text-center hover-elevate transition-all h-full"
                  data-testid={`card-feature-${index}`}
                >
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 md:py-32 px-4 md:px-8 lg:px-12 bg-accent/20">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
                  Featured Work
                </h2>
                <p className="text-muted-foreground text-lg">
                  A glimpse into our recent celebrations
                </p>
              </div>
              <Link href="/portfolio">
                <Button variant="outline" data-testid="button-view-all">
                  View All
                </Button>
              </Link>
            </div>
          </AnimatedSection>

          {portfolioLoading ? (
            <div className="text-center py-12" data-testid="loading-portfolio">
              <p className="text-muted-foreground">Loading portfolio...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {featuredWorks.map((work, index) => (
                <AnimatedSection key={work.id} delay={index * 0.1}>
                  <Link href="/portfolio">
                    <div
                      className="group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer"
                      data-testid={`card-featured-${work.id}`}
                    >
                      <img
                        src={work.imageUrl}
                        alt={`${work.coupleName} wedding`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className="text-2xl font-serif text-white font-light tracking-wide">
                          {work.coupleName}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
                What Couples Say
              </h2>
              <p className="text-muted-foreground text-lg">
                Testimonials from our wonderful clients
              </p>
            </div>
          </AnimatedSection>

          {testimonialsLoading ? (
            <div className="text-center py-12" data-testid="loading-testimonials">
              <p className="text-muted-foreground">Loading testimonials...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <AnimatedSection key={testimonial.id} delay={index * 0.2}>
                  <Card
                    className="p-8 h-full hover-elevate transition-all"
                    data-testid={`card-testimonial-${testimonial.id}`}
                  >
                    <div className="flex gap-1 mb-4">
                      {[...Array(parseInt(testimonial.rating))].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-primary text-primary"
                          data-testid={`star-${testimonial.id}-${i}`}
                        />
                      ))}
                    </div>
                    <p
                      className="text-foreground italic leading-relaxed mb-6"
                      data-testid={`quote-${testimonial.id}`}
                    >
                      "{testimonial.quote}"
                    </p>
                    <p
                      className="font-semibold text-foreground"
                      data-testid={`client-${testimonial.id}`}
                    >
                      {testimonial.clientName}
                    </p>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 px-4 md:px-8 lg:px-12 bg-primary text-primary-foreground">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
              Ready to Tell Your Story?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Let's create beautiful memories together. Get in touch to discuss your wedding
              photography needs.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-contact-cta"
                className="rounded-full px-10 py-6 text-base"
              >
                Contact Us Today
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
