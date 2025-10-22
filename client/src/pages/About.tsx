import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Award, Heart, Users, Palette, Sparkles } from "lucide-react";
import type { TeamMember } from "@shared/schema";

import studioImage from "@assets/stock_images/professional_photogr_cd1cab24.jpg";

const stats = [
  { icon: Users, value: "500+", label: "Happy Couples" },
  { icon: Award, value: "25+", label: "Awards Won" },
  { icon: Camera, value: "10+", label: "Years Experience" },
  { icon: Heart, value: "100%", label: "Satisfaction Rate" },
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

export default function About() {
  const { data: teamResponse, isLoading } = useQuery<{ success: boolean; members: TeamMember[] }>({
    queryKey: ["/api/team"],
  });

  const teamMembers = teamResponse?.members || [];

  return (
    <>
      <Helmet>
        <title>About Us - YP Studios Wedding Photography</title>
        <meta
          name="description"
          content="Meet the YP Studios team. Award-winning wedding photographers with over 10 years of experience capturing beautiful Indian weddings."
        />
        <meta property="og:title" content="About Us - YP Studios" />
        <meta property="og:description" content="Learn about our passion for wedding photography and our experienced team" />
      </Helmet>

      <div className="min-h-screen pt-32 pb-24">
        {/* Hero Section */}
        <section className="px-4 md:px-8 lg:px-12 mb-24">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12">
                <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground mb-6">
                  About YP Studios
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Passionate about capturing life's most precious moments
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-serif font-light text-foreground">
                    Our Story
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Founded in 2014, YP Studios began with a simple mission: to capture the authentic emotions and timeless beauty of Indian weddings. What started as a passion project by founder Yash Patel has grown into one of India's most trusted wedding photography studios.
                    </p>
                    <p>
                      We believe that every wedding tells a unique story, filled with traditions, emotions, and unforgettable moments. Our approach combines artistic vision with journalistic authenticity, ensuring that no precious moment goes unnoticed.
                    </p>
                    <p className="text-primary font-medium italic">
                      "We don't just take photographs; we create visual narratives that you'll cherish for generations."
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-[4/5] rounded-lg overflow-hidden">
                    <img
                      src={studioImage}
                      alt="YP Studios photography team"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 md:px-8 lg:px-12 bg-accent/20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <AnimatedSection key={stat.label} delay={index * 0.1}>
                  <div className="text-center" data-testid={`stat-${index}`}>
                    <div className="flex justify-center mb-4">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <stat.icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <div className="text-4xl md:text-5xl font-serif font-light text-foreground mb-2" data-testid={`stat-value-${index}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>{stat.label}</div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 px-4 md:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
                  Meet Our Team
                </h2>
                <p className="text-lg text-muted-foreground">
                  The passionate professionals behind every perfect shot
                </p>
              </div>
            </AnimatedSection>

            {isLoading ? (
              <div className="text-center py-12" data-testid="loading-team">
                <p className="text-muted-foreground">Loading team members...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {teamMembers.map((member, index) => (
                  <AnimatedSection key={member.id} delay={index * 0.2}>
                    <Card className="p-8 text-center hover-elevate transition-all h-full" data-testid={`card-team-${member.id}`}>
                      <div className="flex justify-center mb-6">
                        <Avatar className="h-32 w-32 ring-4 ring-primary/10">
                          <AvatarImage src={member.imageUrl} alt={member.name} />
                          <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                            {member.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <h3 className="text-2xl font-serif font-semibold text-foreground mb-2" data-testid={`team-name-${member.id}`}>
                        {member.name}
                      </h3>
                      <p className="text-primary font-medium mb-4" data-testid={`team-role-${member.id}`}>{member.role}</p>
                      <p className="text-muted-foreground leading-relaxed" data-testid={`team-bio-${member.id}`}>{member.bio}</p>
                    </Card>
                  </AnimatedSection>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-24 px-4 md:px-8 lg:px-12 bg-accent/20">
          <div className="max-w-5xl mx-auto">
            <AnimatedSection>
              <div className="text-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-6">
                  Our Philosophy
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  <div className="space-y-3" data-testid="philosophy-artistic">
                    <div className="flex justify-center mb-2">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Palette className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Artistic Vision</h3>
                    <p className="text-muted-foreground">
                      Every frame is composed with an artist's eye for beauty and emotion
                    </p>
                  </div>
                  <div className="space-y-3" data-testid="philosophy-authentic">
                    <div className="flex justify-center mb-2">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Heart className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Authentic Moments</h3>
                    <p className="text-muted-foreground">
                      We capture genuine emotions and candid moments as they naturally unfold
                    </p>
                  </div>
                  <div className="space-y-3" data-testid="philosophy-excellence">
                    <div className="flex justify-center mb-2">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Excellence Always</h3>
                    <p className="text-muted-foreground">
                      We're committed to delivering exceptional quality in every project
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>
    </>
  );
}
