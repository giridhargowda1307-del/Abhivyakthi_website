import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-3xl mb-6 tracking-tight">CREATIVE STUDIO</div>
            <p className="text-lg opacity-60 max-w-md leading-relaxed">
              We transform ideas into extraordinary digital experiences.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-sm tracking-widest mb-6 opacity-60">CONNECT</div>
            <div className="space-y-3">
              <div className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity">Instagram</div>
              <div className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity">Twitter</div>
              <div className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity">LinkedIn</div>
              <div className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity">Behance</div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-sm tracking-widest mb-6 opacity-60">CONTACT</div>
            <div className="space-y-3 opacity-80">
              <div>hello@creativestudio.com</div>
              <div>+1 (555) 123-4567</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-60">&copy; {currentYear} Creative Studio. All rights reserved.</p>
          <div className="flex gap-6 text-sm opacity-60">
            <button className="hover:opacity-100 transition-opacity">Privacy Policy</button>
            <button className="hover:opacity-100 transition-opacity">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}