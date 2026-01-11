import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

export function Projects() {
  const projects = [
    {
      id: 1,
      title: "Minimal Fashion",
      category: "E-Commerce",
      description: "A sophisticated online store with seamless shopping experience",
      image: "https://images.unsplash.com/photo-1759844197486-5b3612c7d534?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2plY3QlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY4MTEzMDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      title: "Tech Startup",
      category: "Branding",
      description: "Complete brand identity for innovative technology company",
      image: "https://images.unsplash.com/photo-1693159682660-c125e71844d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMGRlc2t8ZW58MXx8fHwxNzY4MDc1NDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      title: "Urban Architecture",
      category: "Web Design",
      description: "Elegant portfolio website for architecture firm",
      image: "https://images.unsplash.com/photo-1705909773171-4ba952b9c0af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc2ODAzMTk4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      title: "Wellness App",
      category: "Mobile",
      description: "Mindfulness and meditation mobile application",
      image: "https://images.unsplash.com/photo-1731910275165-5e5e4052d28d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2ODA1NTk1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      title: "Restaurant Chain",
      category: "Marketing",
      description: "Digital marketing campaign and brand refresh",
      image: "https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjgxMTEzODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      title: "Fintech Platform",
      category: "UI/UX",
      description: "User experience design for financial services",
      image: "https://images.unsplash.com/photo-1693159682660-c125e71844d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMGRlc2t8ZW58MXx8fHwxNzY4MDc1NDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="text-sm tracking-widest mb-6 opacity-60">SELECTED WORK</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl mb-6 leading-tight">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden aspect-square cursor-pointer bg-black">
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-8 text-center">
                <div className="text-sm tracking-widest mb-4 opacity-80">{project.category}</div>
                <h3 className="text-3xl md:text-4xl mb-4">{project.title}</h3>
                <p className="text-lg opacity-80 mb-6">{project.description}</p>
                <div className="w-12 h-px bg-white"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}