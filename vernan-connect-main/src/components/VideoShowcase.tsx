import { Play } from "lucide-react";
import cameraIcon from "@/assets/camera-icon.png";

const VideoShowcase = () => {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 relative">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4">
            The Highlight Reel
          </h2>
          <p className="text-muted-foreground">Watch the magic we've captured.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Decorative camera illustration */}
          <div className="absolute -left-24 top-1/2 -translate-y-1/2 hidden lg:block">
            <img 
              src={cameraIcon} 
              alt="" 
              className="w-32 h-32 opacity-30"
            />
          </div>

          {/* Film strip decoration top */}
          <div className="flex justify-center mb-4">
            {[...Array(12)].map((_, i) => (
              <div
                key={`top-${i}`}
                className="w-12 h-12 border-2 border-muted mx-1 bg-background/50"
              />
            ))}
          </div>

          {/* Video placeholder */}
          <div className="relative bg-card shadow-2xl">
            <div className="relative aspect-video bg-gradient-to-br from-muted to-background">
              <img
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80"
                alt="Video thumbnail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center shadow-xl transition-transform hover:scale-110">
                  <Play className="w-10 h-10 text-primary-foreground fill-current ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Film strip decoration bottom */}
          <div className="flex justify-center mt-4">
            {[...Array(12)].map((_, i) => (
              <div
                key={`bottom-${i}`}
                className="w-12 h-12 border-2 border-muted mx-1 bg-background/50"
              />
            ))}
          </div>

          {/* Navigation arrows */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 text-6xl font-light text-foreground hover:text-primary transition-colors">
            ‹
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-6xl font-light text-foreground hover:text-primary transition-colors">
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
