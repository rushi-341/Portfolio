import { Github, Linkedin, Code2, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/rushi-341', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/rushiyalamanchili/', label: 'LinkedIn' },
  { icon: Code2, href: 'https://leetcode.com/u/rushiyalamanchili2/', label: 'LeetCode' },
];

export const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 Rushi Yalamanchili
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Built With */}
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            Built with
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            & clean code
          </p>
        </div>
      </div>
    </footer>
  );
};
