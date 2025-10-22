import { Link } from "wouter";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/ypstudios", label: "Instagram", testId: "link-instagram" },
    { icon: Facebook, href: "https://facebook.com/ypstudios", label: "Facebook", testId: "link-facebook" },
  ];

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4" data-testid="footer-brand">
            <h3 className="text-2xl font-serif font-semibold text-foreground" data-testid="footer-title">
              YP Studios
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed" data-testid="footer-description">
              Capturing timeless moments of love and celebration. Your wedding story deserves to be told beautifully.
            </p>
            <div className="flex gap-4 pt-2" data-testid="footer-social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={social.testId}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-accent text-accent-foreground hover-elevate active-elevate-2 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <button
                      data-testid={`link-footer-${link.label.toLowerCase()}`}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  123 Wedding Lane, Mumbai, Maharashtra 400001
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  data-testid="link-phone"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:hello@ypstudios.com"
                  data-testid="link-email"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  hello@ypstudios.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} YP Studios. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground text-center md:text-right">
              Crafted with love for capturing love stories
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
