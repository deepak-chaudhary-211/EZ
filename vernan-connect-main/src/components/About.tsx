import gateIllustration from "@/assets/gate-illustration.png";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <section className="min-h-screen py-16 md:py-24 px-4 md:px-8 relative">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Note and illustration */}
          <div className="space-y-12">
            <div className="bg-amber-100 p-8 rounded-lg shadow-lg rotate-2 max-w-md">
              <p className="text-foreground text-sm md:text-base leading-relaxed italic">
                Some craft films. Some build brands. Some curate art. We bring it all together – a collective of storytellers driven by one belief: every project deserves to be more than just a message, it should become a masterpiece.<br /><br />
                From first spark to final frame, from raw ideas to timeless visuals – we shape stories that stay with you.
              </p>
            </div>

            <div className="flex justify-center">
              <img 
                src={gateIllustration} 
                alt="Illustration" 
                className="w-48 h-48 object-contain opacity-60"
              />
            </div>

            <div className="text-center md:text-left">
              <p className="text-sm italic text-muted-foreground mb-2">Branding Experts</p>
            </div>
          </div>

          {/* Right side - Team and CTA */}
          <div className="space-y-8 text-center md:text-left">
            <div>
              <p className="text-sm italic text-muted-foreground mb-4">Film Makers</p>
              
              {/* Team silhouettes */}
              <div className="flex justify-center gap-4 my-8">
                {[1, 2, 3, 4, 5].map((person) => (
                  <div
                    key={person}
                    className="w-16 h-24 md:w-20 md:h-32 bg-navy rounded-full"
                    style={{
                      clipPath: person === 3 
                        ? 'ellipse(45% 50% at 50% 50%)'
                        : 'ellipse(40% 50% at 50% 50%)',
                    }}
                  />
                ))}
              </div>

              <p className="text-sm italic text-muted-foreground text-right mr-8">Art Curators</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-light text-foreground">
                Take a closer look at the stories V bring to life.
              </h3>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
