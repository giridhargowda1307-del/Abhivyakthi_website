import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div
            className="text-2xl tracking-tight"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif', color: '#DC143C' }}
          >
            Abhivyakthi
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <button onClick={() => scrollToSection("about")} className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
              ABOUT
            </button>
            <button onClick={() => scrollToSection("services")} className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
              SERVICES
            </button>
            <button onClick={() => scrollToSection("projects")} className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
              WORK
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm tracking-wide hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
              CONTACT
            </button>
          </nav>
 
          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: '#DC143C' }}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-gray-100">
            <div className="flex flex-col gap-6">
              <button onClick={() => scrollToSection("about")} className="text-sm tracking-wide text-left hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
                 ABOUT
               </button>
              <button onClick={() => scrollToSection("services")} className="text-sm tracking-wide text-left hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
                 SERVICES
               </button>
              <button onClick={() => scrollToSection("projects")} className="text-sm tracking-wide text-left hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
                 WORK
               </button>
              <button onClick={() => scrollToSection("contact")} className="text-sm tracking-wide text-left hover:opacity-60 transition-opacity" style={{ color: '#DC143C' }}>
                 CONTACT
               </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}