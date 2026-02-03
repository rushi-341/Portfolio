import { Github, Code2 } from 'lucide-react';
import { 
  SiReact, 
  SiNodedotjs, 
  SiMongodb, 
  SiStreamlit, 
  SiRender, 
  SiNetlify 
} from 'react-icons/si';

const platforms = [
  { name: 'GitHub', Icon: Github },
  { name: 'LeetCode', Icon: Code2 },
  { name: 'React', Icon: SiReact },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Streamlit', Icon: SiStreamlit },
  { name: 'Render', Icon: SiRender },
  { name: 'Netlify', Icon: SiNetlify },
];

export const Marquee = () => {
  return (
    <section className="py-16 bg-card border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
        <p className="text-sm text-muted-foreground text-center font-medium tracking-wider uppercase">
          Platforms I Build On
        </p>
      </div>

      <div className="relative">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-card to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-card to-transparent z-10" />

        {/* Marquee Track */}
        <div className="flex animate-marquee">
          {[...platforms, ...platforms].map((platform, index) => (
            <div
              key={`${platform.name}-${index}`}
              className="flex items-center gap-3 mx-8 group cursor-default"
            >
              <platform.Icon 
                className="w-8 h-8 text-muted-foreground grayscale group-hover:grayscale-0 group-hover:text-foreground transition-all duration-300" 
              />
              <span className="text-lg font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300 whitespace-nowrap">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
