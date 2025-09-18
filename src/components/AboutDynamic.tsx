
import React from 'react';

export const AboutDynamic = () => {
  return (
    <section id="about" className="py-16 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Our Story & Values
        </h2>
        <div className="space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Founded with a passion for clean living and environmental responsibility, 
            we started this journey to prove that effective cleaning doesn't require 
            harsh chemicals. Our team of dedicated researchers and environmentalists 
            work tirelessly to create products that are as gentle on your family 
            as they are on our planet.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every formula is meticulously crafted using time-tested natural ingredients 
            combined with modern science. We source our materials ethically, ensuring 
            that every purchase supports sustainable practices and fair trade partnerships 
            around the world.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Join thousands of families who have made the switch to cleaner, 
            safer living. Together, we're building a future where clean homes 
            and a clean planet go hand in hand.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Plant-Based</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">0</div>
            <div className="text-sm text-muted-foreground">Toxic Chemicals</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm text-muted-foreground">Years Research</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">10K+</div>
            <div className="text-sm text-muted-foreground">Happy Families</div>
          </div>
        </div>
      </div>
    </section>
  );
};
