const Stats = () => {
  const stats = [
    { number: "85+", label: "Projects" },
    { number: "50+", label: "Happy Clients" },
    { number: "10+", label: "Experts Team" },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-light text-foreground">
              A montage of familiar faces and names.
            </h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-md">
              Some stories come from the biggest names.<br />
              Others begin with bold, rising voices.<br />
              We've been fortunate to walk alongside both -<br />
              listening, creating, and building stories that matter.
            </p>
          </div>

          {/* Right side - Quote and stats */}
          <div className="space-y-8">
            <div className="text-center md:text-right">
              <p className="text-2xl md:text-4xl script-font text-foreground leading-relaxed mb-8">
                Every project is more than just a brief -<br />
                it's a new chapter waiting to be written.<br />
                <span className="text-lg md:text-2xl">Together, we've crafted tales that inspire,<br />
                connect, and endure.</span>
              </p>
            </div>

            {/* Stats cards */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-end">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-amber-100 p-6 rounded-lg shadow-md min-w-[140px] text-center"
                  style={{
                    transform: `rotate(${index * 2 - 2}deg)`,
                  }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-navy mb-2">
                    {stat.number}
                  </div>
                  <div className="text-primary text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Brand logos scattered */}
            <div className="relative h-40 opacity-60">
              <div className="absolute top-0 right-20 text-primary text-2xl md:text-4xl font-bold transform rotate-12">
                TED
              </div>
              <div className="absolute top-12 right-40 text-primary text-xl md:text-3xl font-bold script-font transform -rotate-6">
                cocaCola
              </div>
              <div className="absolute top-8 left-20 text-primary text-2xl md:text-4xl font-bold transform rotate-45">
                AVION
              </div>
              <div className="absolute bottom-0 right-10 text-primary text-3xl md:text-5xl font-bold transform rotate-90">
                TED
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
