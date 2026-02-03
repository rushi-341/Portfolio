import { useEffect, useState } from 'react';
import { ArrowDown, Calendar, Folder } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ParticleBackground } from './ParticleBackground';
import portraitImage from '@/assets/portrait.jpg';

export const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const name = "Rushi Yalamanchili";

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleScrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      <ParticleBackground />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-muted/20 via-transparent to-transparent opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Animated Name */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
              {name.split('').map((char, index) => (
                <span
                  key={index}
                  className="inline-block"
                  style={{
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0) rotateX(0)' : 'translateY(20px) rotateX(-90deg)',
                    transition: `all 0.5s ease ${index * 0.03}s`,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>

            {/* Title */}
            <p
              className="text-lg md:text-xl text-muted-foreground mb-6 font-medium"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.5s',
              }}
            >
              Aspiring Full-Stack Developer | MERN Stack | Backend-Focused
            </p>

            {/* Tagline */}
            <p
              className="text-base md:text-lg text-muted-foreground/80 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.7s',
              }}
            >
              Building secure, scalable web applications with clean backend architecture and modern frontend experiences.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease 0.9s',
              }}
            >
              <Button
                size="lg"
                onClick={handleScrollToProjects}
                className="group bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-base font-medium"
              >
                <Folder className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleScrollToContact}
                className="group border-border hover:bg-accent px-8 py-6 text-base font-medium"
              >
                <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Get in Touch
              </Button>
            </div>
          </div>

          {/* Portrait Image */}
          <div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateX(0)' : 'translateX(30px)',
              transition: 'all 0.8s ease 0.3s',
            }}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-radial from-muted/30 to-transparent blur-3xl scale-150 animate-glow-pulse" />
              
              {/* Image Container */}
              <div className="relative w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[480px] rounded-2xl overflow-hidden gradient-border">
                <img
                  src={portraitImage}
                  alt="Rushi Yalamanchili"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.6s ease 1.2s',
          }}
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
