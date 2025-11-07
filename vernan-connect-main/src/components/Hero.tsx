import mandalaPattern from "@/assets/mandala-pattern.png";

const Hero = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center px-4 md:px-8 overflow-hidden">
      {/* Mandala background */}
      <div 
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] opacity-10"
        style={{
          backgroundImage: `url(${mandalaPattern})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        }}
      />

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Logo Section */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div className="relative">
            <h1 className="text-6xl md:text-8xl font-bold text-foreground">
              <span className="text-primary">V</span>Films
            </h1>
          </div>
        </div>

        {/* Tagline Section */}
        <div className="flex flex-col space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl script-font text-foreground leading-relaxed">
            Varnan is where stories find<br />their voice and form
          </h2>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start text-primary text-lg md:text-xl font-medium">
            <span>Films</span>
            <span>.</span>
            <span>Brands</span>
            <span>.</span>
            <span>Art</span>
          </div>
          <p className="text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed">
            Since 2009, V've been telling stories - stories of people,
            their journeys, and the places that shape them.
            Some begin in polished boardrooms, others in humble
            village squares. But every story starts the same way - by
            listening with intention. V believes it takes trust, patience,
            and an eye for the unseen to capture what truly matters.<br />
            V doesn't just tell stories - V honors them.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
