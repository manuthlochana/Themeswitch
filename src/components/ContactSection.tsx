import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend service
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/manuth-lochana-8940a4347/",
      icon: <Linkedin className="w-6 h-6" />,
      color: "hover:text-blue-600"
    },
    {
      name: "GitHub",
      url: "https://github.com/manuthlochana",
      icon: <Github className="w-6 h-6" />,
      color: "hover:text-gray-800"
    },
    {
      name: "Email",
      url: "mailto:hello@manuthlochana.dev",
      icon: <Mail className="w-6 h-6" />,
      color: "hover:text-red-600"
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16 animate-fadeInUp">
          Let's <span className="text-primary">Connect</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="glass-panel p-8 rounded-2xl animate-slideInLeft">
              <h3 className="text-2xl font-bold text-foreground mb-6">Send me a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="glass-panel border-white/20 focus:border-primary/50"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="glass-panel border-white/20 focus:border-primary/50"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="glass-panel border-white/20 focus:border-primary/50 resize-none"
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info & Social Links */}
            <div className="space-y-8 animate-slideInRight">
              <div className="glass-panel p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-foreground mb-6">Get in touch</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I'm always interested in discussing new opportunities, creative projects, 
                  or just having a chat about technology and innovation. Feel free to reach out!
                </p>

                <div className="space-y-4">
                  <div className="flex items-center text-muted-foreground">
                    <Mail className="w-5 h-5 mr-3 text-primary" />
                    <span>hello@manuthlochana.dev</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <div className="w-5 h-5 mr-3 flex items-center justify-center">
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                    </div>
                    <span>Available for new opportunities</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-foreground mb-6">Connect with me</h3>
                <div className="grid grid-cols-1 gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 glass-panel rounded-lg hover:glow-effect smooth-transition group"
                    >
                      <div className={`text-muted-foreground group-hover:text-primary smooth-transition mr-4`}>
                        {link.icon}
                      </div>
                      <div>
                        <div className="font-medium text-foreground group-hover:text-primary smooth-transition">
                          {link.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {link.name === "Email" ? "hello@manuthlochana.dev" : `@manuthlochana`}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;