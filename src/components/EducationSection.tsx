import { GraduationCap, BookOpen, Target, Zap } from "lucide-react";

const EducationSection = () => {
  const educationItems = [
    {
      title: "Python & Web Development",
      institution: "Open University",
      status: "Completed",
      description: "Comprehensive courses covering Python programming fundamentals and modern web development practices.",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      title: "AI & Machine Learning",
      institution: "Self-Directed Learning",
      status: "Ongoing",
      description: "Deep dive into artificial intelligence, focusing on LLaMA models, fine-tuning techniques, and practical AI applications.",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      title: "Creative Design & Video Production",
      institution: "Professional Development",
      status: "Ongoing",
      description: "Advanced training in motion graphics, video editing, and creative design through Thunder Storm Studio projects.",
      icon: <Target className="w-6 h-6" />
    },
    {
      title: "Cybersecurity Fundamentals",
      institution: "Various Platforms",
      status: "In Progress",
      description: "Ethical hacking principles, security analysis, and system penetration testing including mobile device security.",
      icon: <Zap className="w-6 h-6" />
    }
  ];

  const currentTraining = [
    "Advanced AI Model Fine-tuning",
    "Full-Stack Development Mastery", 
    "Creative Direction & Brand Strategy",
    "Cybersecurity & Ethical Hacking"
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16 animate-fadeInUp">
          Education & <span className="text-primary">Learning</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          {/* Education Timeline */}
          <div className="space-y-8 mb-12">
            {educationItems.map((item, index) => (
              <div
                key={item.title}
                className="flex flex-col md:flex-row glass-panel p-6 rounded-xl hover:glow-effect smooth-transition animate-slideInLeft"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4 md:mb-0 md:mr-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                      {item.icon}
                    </div>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'Completed' 
                        ? 'bg-accent/20 text-accent border border-accent/30' 
                        : 'bg-primary/20 text-primary border border-primary/30'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-primary font-medium mb-2">{item.institution}</p>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Current Training */}
          <div className="glass-panel p-8 rounded-2xl animate-slideInRight">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <BookOpen className="w-6 h-6 mr-3 text-primary" />
              Currently Undertaking
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {currentTraining.map((training, index) => (
                <div
                  key={training}
                  className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-muted-foreground">{training}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 pt-6">
              <h4 className="text-lg font-semibold text-primary mb-3">Career Aspiration</h4>
              <p className="text-muted-foreground leading-relaxed">
                Aspiring software engineer combining technical expertise with creative vision. 
                My goal is to bridge the gap between cutting-edge technology and innovative design, 
                creating solutions that are both functionally robust and visually compelling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;