import { Code, Database, Brain, Shield, Palette, Wrench } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code className="w-8 h-8" />,
      skills: ["Python", "HTML", "CSS", "JavaScript", "SQL", "PHP"],
      color: "text-primary"
    },
    {
      title: "Frameworks",
      icon: <Wrench className="w-8 h-8" />,
      skills: ["React", "Node.js", "Express", "Next.js"],
      color: "text-accent"
    },
    {
      title: "Databases",
      icon: <Database className="w-8 h-8" />,
      skills: ["MySQL", "PostgreSQL", "VectorDB"],
      color: "text-primary"
    },
    {
      title: "AI & ML",
      icon: <Brain className="w-8 h-8" />,
      skills: ["Hugging Face", "LLaMA 4", "PEFT fine-tuning", "Model training", "AI system building"],
      color: "text-accent"
    },
    {
      title: "Cybersecurity",
      icon: <Shield className="w-8 h-8" />,
      skills: ["Ethical hacking basics", "iPhone Jailbreak experience"],
      color: "text-primary"
    },
    {
      title: "Creative Tools",
      icon: <Palette className="w-8 h-8" />,
      skills: ["After Effects", "Photoshop", "Premiere Pro", "Illustrator", "Figma"],
      color: "text-accent"
    }
  ];

  const otherTools = [
    "Git", "GitHub", "Arduino", "IoT", "Docker", "Linux", "Postman"
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16 animate-fadeInUp">
          Skills & <span className="text-primary">Technologies</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-panel p-6 rounded-xl hover:glow-effect smooth-transition animate-slideInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <div className={`${category.color} mr-3`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white/10 text-sm text-muted-foreground rounded-full border border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:bg-white/5 dark:border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Work in AI Highlight */}
        <div className="glass-panel p-8 rounded-2xl mb-8 animate-slideInLeft">
          <h3 className="text-2xl font-bold text-primary mb-4 flex items-center">
            <Brain className="w-6 h-6 mr-3" />
            Recent Work in AI
          </h3>
          <p className="text-lg text-muted-foreground mb-4">
            Currently working on advanced AI projects using Hugging Face's LLaMA 4 fine-tuning techniques, 
            focusing on PEFT (Parameter-Efficient Fine-Tuning) methods for creating specialized AI models.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Hugging Face", "LLaMA 4", "PEFT", "Model Training", "AI Systems"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-full border border-accent/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Other Tools */}
        <div className="glass-panel p-6 rounded-xl animate-slideInRight">
          <h3 className="text-xl font-semibold text-foreground mb-4">Other Tools & Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {otherTools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
