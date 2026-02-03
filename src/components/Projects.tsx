import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { ExternalLink, Github, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Expense Tracker',
    description: 'A full-stack expense tracking application with secure authentication and analytics dashboard.',
    github: 'https://github.com/rushi-341/Expense_tracker',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    features: [
      'Secure JWT-based authentication',
      'Protected routes',
      'Expense CRUD operations',
      'Weekly expense analytics with charts',
      'Date-based filtering',
    ],
    badges: ['Render', 'Netlify'],
  },
  {
    title: 'PDF Chatbot',
    description: 'An AI-powered chatbot that enables natural language querying of PDF documents using RAG.',
    github: 'https://github.com/rushi-341/PDF-Chatbot',
    techStack: ['Python', 'LangChain', 'FAISS', 'LLaMA 3.1', 'Streamlit'],
    features: [
      'PDF upload support',
      'Natural language querying',
      'Retrieval-Augmented Generation (RAG)',
      'Real-time chat interface',
    ],
    badges: ['Streamlit'],
  },
];

export const Projects = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="projects" className="section-padding bg-background">
      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase mb-4 block">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Recent Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative p-8 rounded-2xl bg-card border border-border hover:border-muted-foreground/30 transition-all duration-500 card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-muted-foreground transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-accent hover:bg-muted transition-colors"
                >
                  <Github className="w-5 h-5 text-foreground" />
                </a>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium text-foreground bg-accent rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Badges */}
              <div className="flex items-center gap-2 pt-4 border-t border-border">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground mr-2">Deployed on:</span>
                {project.badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2 py-1 text-xs font-medium text-muted-foreground bg-muted rounded"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* GitHub Link Button */}
              <div className="mt-6">
                <Button
                  asChild
                  variant="outline"
                  className="w-full group/btn border-border hover:bg-accent"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                    <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
