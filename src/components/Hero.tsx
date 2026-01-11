import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1705909773171-4ba952b9c0af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc2ODAzMTk4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white pt-20">
        <div className="max-w-4xl">
          <div className="text-sm tracking-widest mb-8 opacity-60">CREATIVE AGENCY</div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-8 leading-tight tracking-tight">
            We Create
            <br />
            <span className="italic">Digital Magic</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-12 opacity-80 max-w-2xl leading-relaxed">
            Transforming bold ideas into stunning digital experiences that captivate and inspire.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => scrollToSection("projects")}
              className="px-10 py-4 bg-white text-black hover:bg-gray-100 transition-colors text-sm tracking-widest"
            >
              VIEW WORK
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="px-10 py-4 border border-white text-white hover:bg-white hover:text-black transition-colors text-sm tracking-widest"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white opacity-60 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <div className="text-xs tracking-widest">SCROLL</div>
          <div className="w-px h-12 bg-white"></div>
        </div>
      </div>
    </section>
  );
}