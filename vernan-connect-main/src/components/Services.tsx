import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      title: "Film Production",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    },
    {
      title: "Branding",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    },
    {
      title: "Art Curation",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4">
            The storyboard reveals the breadth of our craft.
          </h2>
          <div className="w-64 h-1 mx-auto">
            <svg viewBox="0 0 256 10" className="w-full">
              <path
                d="M0,5 Q64,0 128,5 T256,5"
                stroke="hsl(var(--navy))"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-white p-4 shadow-2xl transform hover:scale-105 transition-transform"
              style={{
                transform: `rotate(${index * 2 - 2}deg)`,
              }}
            >
              <div className="relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-amber-50 transform -rotate-3 shadow-md" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover mb-4"
                />
                <div className="text-center py-4 bg-white border-t-8 border-white">
                  <h3 className="text-xl font-medium text-foreground">
                    {service.title}
                  </h3>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Decorative mandala border */}
        <div className="mt-12 h-16 opacity-30">
          <svg viewBox="0 0 1200 60" className="w-full h-full">
            {[...Array(12)].map((_, i) => (
              <g key={i} transform={`translate(${i * 100 + 50}, 30)`}>
                <circle cx="0" cy="0" r="8" fill="hsl(var(--mandala-color))" />
                <circle cx="0" cy="0" r="12" fill="none" stroke="hsl(var(--mandala-color))" strokeWidth="1" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Services;
