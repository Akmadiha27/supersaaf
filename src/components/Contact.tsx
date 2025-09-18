import { Button } from "./ui/button";
import { MessageCircle, Mail, Phone, MapPin, Clock, HelpCircle } from "lucide-react";
import { useWebsiteImages } from "@/hooks/useWebsiteImages";

const Contact = () => {
  const { getImageUrl } = useWebsiteImages();
  
  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "We deliver across India within 3-7 working days. Metro cities receive orders faster."
    },
    {
      question: "Is SuperSaaf really safe for pets?",
      answer: "Yes! Our coconut-based formula is 100% pet-safe. No toxic chemicals that harm your furry friends."
    },
    {
      question: "Can I return if not satisfied?",
      answer: "Absolutely! We offer a 30-day money-back guarantee if you're not completely satisfied."
    },
    {
      question: "How do I join the Lakhpati Didi program?",
      answer: "Contact us via WhatsApp or call our support team. We'll guide you through the simple registration process."
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about SuperSaaf or want to join our women's empowerment program? 
            We're here to help!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="animate-fade-in-up">
            <div className="bg-card rounded-2xl p-8 shadow-soft mb-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">WhatsApp Support</h4>
                    <p className="text-muted-foreground mb-2">Quick responses in Hindi & English</p>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      +91 7981295558
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-muted-foreground">support@supersaaf.in</p>
                    <p className="text-muted-foreground">partnerships@supersaaf.in</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Customer Care</h4>
                    <p className="text-muted-foreground">1800-SUPERSAAF (Toll-free)</p>
                    <p className="text-muted-foreground">+91 11 4567 8901</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-muted-foreground">
                      SuperSaaf Innovations Pvt. Ltd.<br />
                      Edventure Park beside NMDC - Vijaya Nagar Colony Road,<br />
                      NMDC Colony, Venkatadri Colony, Masab Tank,<br />
                      Hyderabad, Telangana 500004
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Support Hours</h4>
                    <p className="text-muted-foreground">
                      Monday - Saturday: 9:00 AM - 8:00 PM<br />
                      Sunday: 10:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="cta" size="lg" className="h-auto py-4">
                <MessageCircle className="h-5 w-5 mb-2" />
                <div>
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-xs opacity-90">Instant Support</div>
                </div>
              </Button>
              <Button variant="outline" size="lg" className="h-auto py-4">
                <Phone className="h-5 w-5 mb-2" />
                <div>
                  <div className="font-semibold">Call Us</div>
                  <div className="text-xs opacity-70">Voice Support</div>
                </div>
              </Button>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="bg-card rounded-2xl p-8 shadow-soft">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">Frequently Asked Questions</h3>
              </div>
              
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                    <h4 className="font-semibold mb-2">{faq.question}</h4>
                    <p className="text-muted-foreground text-sm">{faq.answer}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-muted-foreground text-sm mb-4">
                  Still have questions? We're here to help!
                </p>
                <Button variant="outline" className="w-full">
                  View All FAQs
                </Button>
              </div>
            </div>
            
            {/* Language Support */}
            <div className="mt-6 bg-accent rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">हिंदी सपोर्ट उपलब्ध</span> • Hindi Support Available<br />
                We speak your language - reach out in Hindi or English!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
