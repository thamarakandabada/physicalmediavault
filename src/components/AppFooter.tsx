import { Link } from "react-router-dom";
import { Github } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AppFooter() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="container py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href={SITE_CONFIG.ownerUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={SITE_CONFIG.ownerLogoUrl} alt={SITE_CONFIG.ownerLogoAlt} className="w-6 h-6 rounded" />
            <div className="text-sm">
              <span className="font-display font-bold text-foreground">{SITE_CONFIG.ownerName}</span>
              <span className="text-muted-foreground ml-2">{SITE_CONFIG.ownerTagline}</span>
            </div>
          </a>
          <nav className="flex items-center gap-4">
            {SITE_CONFIG.footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-border" />
      <div className="container py-6">
        <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Github className="w-3.5 h-3.5" />
            <span>Open source —</span>
            <a
              href={SITE_CONFIG.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline underline-offset-2"
            >
              clone it, make it yours
            </a>
          </div>
          <span className="text-border">·</span>
          <Link
            to="/colophon"
            className="hover:text-primary transition-colors underline underline-offset-2"
          >
            Colophon
          </Link>
        </div>
      </div>
    </footer>
  );
}
