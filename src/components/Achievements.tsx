import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useEffect, useState } from 'react';
import { Trophy, Users, Music, Calendar } from 'lucide-react';

const achievements = [
  {
    icon: Users,
    title: 'Head, Telugu Sahithi Samithi',
    description: 'SASTRA University - Led and organized cultural activities',
  },
  {
    icon: Music,
    title: 'Lead Singer & Cluster Head',
    description: '"Paataku Pranam Pallavi Ayte" - Musical performance group',
  },
  {
    icon: Calendar,
    title: 'Event Organizer',
    description: 'Organized and managed multiple cultural & musical events',
  },
];

const stats = [
  { value: 10, suffix: '+', label: 'Events Organized' },
  { value: 100, suffix: '+', label: 'Team Members Led' },
  { value: 4, suffix: '', label: 'Years Active' },
];

const AnimatedCounter = ({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <span className="text-3xl md:text-4xl font-bold text-foreground">
      {count}{suffix}
    </span>
  );
};

export const Achievements = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section id="achievements" className="section-padding bg-background">
      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase mb-4 block">
            Leadership & Activities
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Achievements
          </h2>
        </div>

        {/* Stats Counter */}
        <div
          className={`grid grid-cols-3 gap-6 mb-16 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-card border border-border">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} isVisible={isVisible} />
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className={`group p-6 rounded-2xl bg-card border border-border hover:border-muted-foreground/30 transition-all duration-500 card-hover ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-accent group-hover:bg-muted transition-colors">
                  <achievement.icon className="w-6 h-6 text-foreground" />
                </div>
                <Trophy className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
