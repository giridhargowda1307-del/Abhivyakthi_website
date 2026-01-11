import { Award, Users, Target, Zap } from "lucide-react";
import { Card } from "./ui/card";

export function About() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="text-sm tracking-widest mb-6 opacity-60">ABOUT US</div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-8 leading-tight">
              Crafting Experiences That Matter
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                We are a creative studio that believes in the power of design to transform businesses and create meaningful connections with audiences.
              </p>
              <p>
                With over 15 years of experience, our team combines strategic thinking with exceptional creativity to deliver solutions that not only look beautiful but drive real results.
              </p>
              <p>
                Every project is an opportunity to push boundaries, challenge conventions, and create something extraordinary.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <div className="text-5xl mb-2">200+</div>
                <div className="text-sm tracking-wider opacity-60">PROJECTS</div>
              </div>
              <div>
                <div className="text-5xl mb-2">50+</div>
                <div className="text-sm tracking-wider opacity-60">CLIENTS</div>
              </div>
              <div>
                <div className="text-5xl mb-2">15+</div>
                <div className="text-sm tracking-wider opacity-60">YEARS</div>
              </div>
              <div>
                <div className="text-5xl mb-2">30+</div>
                <div className="text-sm tracking-wider opacity-60">AWARDS</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-none overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjgxMTEzODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Abstract Design"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}