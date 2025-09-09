import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProjectsSection = () => {
  const projects = [
    {
      title: "AI Personal Assistant",
      description: "Advanced AI assistant built using Hugging Face's LLaMA 4 fine-tuning techniques, featuring natural language processing and contextual understanding.",
      tags: ["Hugging Face", "LLaMA 4", "Python", "AI/ML"],
      link: "https://huggingface.co/spaces/manuthlochana/Mybolt",
      linkText: "View on Hugging Face"
    },
    {
      title: "Simple Chat App",
      description: "Real-time messaging application with Python backend and SQL database, featuring user authentication and message persistence.",
      tags: ["Python", "SQL", "WebSocket", "Backend"],
      link: "#",
      linkText: "View Project"
    },
    {
      title: "After Effects Motion Pack",
      description: "Collection of custom motion graphics templates and animations for video editing, showcasing creative design and technical animation skills.",
      tags: ["After Effects", "Motion Graphics", "Design", "Animation"],
      link: "#",
      linkText: "View Pack"
    },
    {
      title: "Thunder Storm Studio Works",
      description: "Portfolio of video editing and design projects from my creative studio, featuring commercials, promotional videos, and brand content.",
      tags: ["Video Editing", "Creative Direction", "Branding", "Design"],
      link: "#",
      linkText: "View Studio"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16 animate-fadeInUp">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-panel p-6 rounded-xl hover:glow-effect hover:-translate-y-2 smooth-transition animate-slideInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button
                asChild
                variant="floating"
                size="sm"
              >
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {project.linkText}
                </a>
              </Button>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center animate-slideInUp">
          <div className="glass-panel p-8 rounded-2xl inline-block">
            <h3 className="text-2xl font-bold text-foreground mb-4">Explore More Projects</h3>
            <p className="text-muted-foreground mb-6">
              Check out my GitHub for more projects and open-source contributions
            </p>
            <Button
              asChild
              variant="hero"
              size="lg"
            >
              <a 
                href="https://github.com/manuthlochana" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <Github className="w-5 h-5 mr-3" />
                View GitHub Profile
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;