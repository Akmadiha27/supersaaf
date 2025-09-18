
import { Heart, Target, Users, Leaf } from "lucide-react";
import { useWebsiteImages } from "@/hooks/useWebsiteImages";

const About = () => {
  const { getImageUrl } = useWebsiteImages();
  
  const values = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Safe Homes",
      description: "Every family deserves a clean, safe environment free from harmful chemicals"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Women Empowerment",
      description: "Creating opportunities for women to achieve financial independence"
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainable Future",
      description: "Reducing plastic waste and protecting our planet for future generations"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-gradient">Story</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Born from a conscious sustainable human and a vision for safer homes across India.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Founder Story */}
          <div className="animate-fade-in-up">
            <div className="bg-card rounded-2xl p-8 shadow-soft">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
                  HB
                </div>
                <div>
                  <h3 className="text-xl font-bold">Husna Banu</h3>
                  <p className="text-muted-foreground">Founder & CEO</p>
                </div>
              </div>
              
              <blockquote className="text-lg italic text-muted-foreground mb-6">
                "When my niece had an allergic reaction to traditional floor cleaners, 
                I knew something had to change. Every child deserves to crawl and play 
                on floors that are truly safe."
              </blockquote>
              
              <p className="text-muted-foreground mb-4">
                Husna left her corporate job to create SuperSaaf after witnessing firsthand 
                how harsh chemicals in cleaning products can harm our loved ones. With a 
                background in chemistry and a sustainable mindset, she spent two years 
                perfecting the coconut-based formula.
              </p>
              
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">2+ Years</div>
                  <div className="text-sm text-muted-foreground">R&D</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Natural</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">2500+</div>
                  <div className="text-sm text-muted-foreground">Families</div>
                </div>
              </div>
            </div>
          </div>

          {/* Advisor */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="bg-card rounded-2xl p-8 shadow-soft">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-primary font-bold text-xl">
                  MF
                </div>
                <div>
                  <h3 className="text-xl font-bold">Meraj Faheem</h3>
                  <p className="text-muted-foreground">Strategic Advisor</p>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4">
                Serial entrepreneur and mentor with over 15 years of experience in 
                building sustainable businesses. Meraj guides SuperSaaf's growth strategy 
                and environmental sustainability initiatives.
              </p>
              
              <div className="bg-accent p-4 rounded-lg">
                <p className="text-sm italic">
                  "SuperSaaf represents the future of conscious capitalism - 
                  profitable business with purpose, creating sustainable solutions 
                  while protecting our environment."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="animate-fade-in-up">
          <h3 className="text-3xl font-bold text-center mb-12">Our Values</h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground mx-auto mb-4">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{value.title}</h4>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Statement */}
        <div className="bg-gradient-hero rounded-2xl p-12 text-center animate-fade-in-up">
          <div className="max-w-3xl mx-auto">
            <Target className="h-12 w-12 text-primary mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-xl text-muted-foreground mb-8">
              To create a world where every home is safe, every individual is empowered 
              to make sustainable choices, and every decision we make protects our planet 
              for future generations.
            </p>
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">1M+</div>
                <div className="text-muted-foreground">Homes by 2025</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                <div className="text-muted-foreground">Sustainable Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">0</div>
                <div className="text-muted-foreground">Plastic Waste</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
