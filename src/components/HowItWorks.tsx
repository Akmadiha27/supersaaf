
import { Droplets, Timer, Sparkles } from "lucide-react";
import { useWebsiteImages } from "@/hooks/useWebsiteImages";

const HowItWorks = () => {
  const { getImageUrl } = useWebsiteImages();
  
  const steps = [
    {
      icon: <Droplets className="h-8 w-8" />,
      title: "Drop 1 Sheet",
      description: "Add one SuperSaaf sheet to a bucket of water",
      image: "💧"
    },
    {
      icon: <Timer className="h-8 w-8" />,
      title: "Let it Dissolve",
      description: "Wait 5 seconds for complete dissolution",
      image: "⏱️"
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Mop with Confidence",
      description: "Clean average 3BHK house safely and effectively",
      image: "✨"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4">
            How <span className="text-gradient">SuperSaaf</span> Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to the cleanest, safest floors your family has ever experienced.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground mx-auto shadow-warm">
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold text-primary">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-card rounded-2xl p-8 shadow-soft animate-fade-in-up">
          <h3 className="text-2xl font-bold text-center mb-8">SuperSaaf vs Traditional Cleaners</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">SuperSaaf</th>
                  <th className="text-center py-4 px-4 font-semibold text-muted-foreground">Traditional Liquid</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Storage Space</td>
                  <td className="text-center py-4 px-4">
                    <span className="inline-flex items-center gap-2 bg-success-light text-success px-3 py-1 rounded-full">
                      ✓ Compact sheets
                    </span>
                  </td>
                  <td className="text-center py-4 px-4 text-muted-foreground">Bulky bottles</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Pet Safety</td>
                  <td className="text-center py-4 px-4">
                    <span className="inline-flex items-center gap-2 bg-success-light text-success px-3 py-1 rounded-full">
                      ✓ 100% Safe
                    </span>
                  </td>
                  <td className="text-center py-4 px-4 text-muted-foreground">Chemical risks</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Environmental Impact</td>
                  <td className="text-center py-4 px-4">
                    <span className="inline-flex items-center gap-2 bg-success-light text-success px-3 py-1 rounded-full">
                      ✓ Zero plastic waste
                    </span>
                  </td>
                  <td className="text-center py-4 px-4 text-muted-foreground">Plastic pollution</td>
                </tr>
                <tr>
                  <td className="py-4 px-4">Cost per Use</td>
                  <td className="text-center py-4 px-4">
                    <span className="inline-flex items-center gap-2 bg-success-light text-success px-3 py-1 rounded-full">
                      ✓ ₹6 per use
                    </span>
                  </td>
                  <td className="text-center py-4 px-4 text-muted-foreground">₹8-12 per use</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Demo Video CTA */}
        <div className="text-center mt-12 animate-fade-in-up">
          <div className="bg-gradient-hero rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">See It In Action</h3>
            <p className="text-muted-foreground mb-6">
              Watch how SuperSaaf dissolves completely and cleans effectively in under 60 seconds.
            </p>
            <button className="inline-flex items-center gap-3 bg-background text-foreground px-8 py-4 rounded-lg shadow-soft hover:shadow-warm transition-smooth">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-foreground ml-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="font-semibold">Watch Demo Video</div>
                <div className="text-sm text-muted-foreground">2 min real-time demonstration</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
