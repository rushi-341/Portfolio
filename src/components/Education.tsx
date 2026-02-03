import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const education = [
  {
    degree: 'B.Tech – Electrical Engineering',
    institution: 'SASTRA University, Thanjavur',
    period: '2021 – 2025',
    score: 'CGPA: 7.29',
    isCurrent: true,
  },
  {
    degree: 'Intermediate',
    institution: 'Vignan Jyothi Junior College, Andhra Pradesh',
    period: '2019 – 2021',
    score: '964 / 1000',
    isCurrent: false,
  },
];

export const Education = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section id="education" className="section-padding bg-card">
      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase mb-4 block">
            Academic Background
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Education
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {education.map((item, index) => (
            <div
              key={item.degree}
              className={`relative flex items-start gap-8 mb-12 last:mb-0 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-foreground border-4 border-background z-10" />

              {/* Content Card */}
              <div
                className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] p-6 rounded-2xl bg-background border border-border hover:border-muted-foreground/30 transition-all duration-300 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}
              >
                {item.isCurrent && (
                  <span className="inline-block px-3 py-1 text-xs font-medium text-foreground bg-accent rounded-full mb-4">
                    Current
                  </span>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-accent">
                    <GraduationCap className="w-5 h-5 text-foreground" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{item.degree}</h3>
                </div>

                <div className="space-y-2 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    {item.institution}
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    {item.period}
                  </p>
                  <p className="text-foreground font-semibold mt-3">{item.score}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
