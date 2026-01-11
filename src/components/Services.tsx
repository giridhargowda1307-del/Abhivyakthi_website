import { Palette, Code, Smartphone, Megaphone, Layers, TrendingUp } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Palette,
      title: "Brand Identity",
      description: "Creating distinctive brand identities that resonate with your audience and stand out in the market."
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Building responsive, high-performance websites with cutting-edge technology and best practices."
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Designing and developing intuitive mobile applications for iOS and Android platforms."
    },
    {
      icon: Layers,
      title: "UI/UX Design",
      description: "Crafting user-centered designs that deliver seamless and engaging digital experiences."
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description: "Strategic marketing campaigns that drive engagement and deliver measurable results."
    },
    {
      icon: TrendingUp,
      title: "Strategy & Consulting",
      description: "Providing expert guidance to help your business navigate the digital landscape."
    }
  ];

  return (
    <section id="services" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="text-sm tracking-widest mb-6 opacity-60">WHAT WE DO</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl mb-6 leading-tight">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive suite of services to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div key={index} className="group">
              <div className="mb-6 inline-block p-4 bg-black text-white group-hover:bg-gray-800 transition-colors">
                <service.icon className="size-8" />
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
