import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Contact Information */}
          <div>
            <div className="text-sm tracking-widest mb-6 opacity-60">GET IN TOUCH</div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-8 leading-tight">
              Let's Create Something Amazing
            </h2>
            <p className="text-lg opacity-80 mb-12 leading-relaxed">
              Whether you're looking to start a new project or explore partnership opportunities, we'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div>
                <div className="text-sm tracking-wider opacity-60 mb-2">EMAIL</div>
                <div className="text-xl">hello@creativestudio.com</div>
              </div>
              <div>
                <div className="text-sm tracking-wider opacity-60 mb-2">PHONE</div>
                <div className="text-xl">+1 (555) 123-4567</div>
              </div>
              <div>
                <div className="text-sm tracking-wider opacity-60 mb-2">ADDRESS</div>
                <div className="text-xl">123 Creative Street<br />New York, NY 10001</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="YOUR NAME"
                  required
                  className="bg-transparent border-white/20 border-0 border-b rounded-none px-0 py-4 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-white"
                />
              </div>

              <div>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="YOUR EMAIL"
                  required
                  className="bg-transparent border-white/20 border-0 border-b rounded-none px-0 py-4 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-white"
                />
              </div>

              <div>
                <Input
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="SUBJECT"
                  required
                  className="bg-transparent border-white/20 border-0 border-b rounded-none px-0 py-4 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-white"
                />
              </div>

              <div>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="YOUR MESSAGE"
                  rows={5}
                  required
                  className="bg-transparent border-white/20 border-0 border-b rounded-none px-0 py-4 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-white resize-none"
                />
              </div>

              <button 
                type="submit"
                className="px-10 py-4 bg-white text-black hover:bg-gray-100 transition-colors text-sm tracking-widest"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}