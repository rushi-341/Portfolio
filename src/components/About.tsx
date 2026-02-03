import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import workspaceImage from '@/assets/workspace.jpg';

export const About = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 opacity-10">
        <img
          src={workspaceImage}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden gradient-border">
              <img
                src={workspaceImage}
                alt="Developer workspace"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 glass-strong rounded-xl p-4 shadow-lg">
              <p className="text-3xl font-bold text-foreground">3+</p>
              <p className="text-sm text-muted-foreground">Years Learning</p>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase mb-4 block">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Passionate about building
              <span className="text-muted-foreground"> digital experiences</span>
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                I am a results-driven developer with hands-on experience in React, Node.js, Express.js, and MongoDB, with a strong interest in Generative AI.
              </p>
              <p>
                I enjoy building real-world applications, designing secure APIs, and learning scalable backend systems.
              </p>
              <p>
                I am currently preparing for software engineering roles while strengthening my problem-solving skills through DSA and project-based learning.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-foreground">2+</p>
                <p className="text-sm text-muted-foreground mt-1">Projects Built</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-foreground">MERN</p>
                <p className="text-sm text-muted-foreground mt-1">Stack Focus</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-foreground">2025</p>
                <p className="text-sm text-muted-foreground mt-1">Graduating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
