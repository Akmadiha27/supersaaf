
import { Heart, Leaf, Users, Mail, MessageCircle, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Shop", href: "#shop" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const programs = [
    { name: "Lakhpati Didi Program", href: "#lakhpati-didi" },
    { name: "Bulk Orders", href: "#contact" },
    { name: "Sustainability", href: "#about" },
    { name: "Partnerships", href: "#contact" },
  ];

  const support = [
    { name: "Contact Us", href: "#contact" },
    { name: "FAQs", href: "#contact" },
    { name: "Shipping Info", href: "#contact" },
    { name: "Returns", href: "#contact" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold">S</span>
              </div>
              <span className="text-2xl font-bold">SuperSaaf</span>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed">
              India's first coconut-based floor cleaning sheets. 
              Safe homes, empowered women, sustainable future.
            </p>
            
            {/* Impact Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-lg font-bold text-primary">7500+</div>
                <div className="text-xs text-background/70">Sheets Sold</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-primary">100+</div>
                <div className="text-xs text-background/70">Earning Didis</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-primary">2500+</div>
                <div className="text-xs text-background/70">Happy Homes</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-smooth">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Programs</h3>
            <ul className="space-y-3">
              {programs.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Support</h3>
            <ul className="space-y-3 mb-6">
              {support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-background/70">
                <Mail className="h-4 w-4" />
                <span className="text-sm">support@supersaaf.in</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">+91 7981295558</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="text-background/70 text-sm">
              © 2024 SuperSaaf Innovations Pvt. Ltd. All rights reserved.
            </div>
            
            {/* Values Icons */}
            <div className="flex items-center gap-6 text-background/70">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                <span className="text-sm">Made with Love in India</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-sm">Women-led</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm">Eco-friendly</span>
              </div>
            </div>
            
            <div className="flex gap-6 text-sm text-background/70">
              <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-smooth">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
