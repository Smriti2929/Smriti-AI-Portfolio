import { SiGithub, SiHuggingface } from "react-icons/si";
import { Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/50 backdrop-blur mt-12 py-12">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-mono text-primary font-bold tracking-tighter text-xl">&lt;SA /&gt;</span>
          <p className="text-muted-foreground text-sm font-light">
            Smriti Asthana &mdash; AI Engineer | Machine Learning Engineer
          </p>
        </div>
        
        <div className="flex gap-4">
          <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-primary hover:text-white transition-colors text-muted-foreground" data-testid="footer-icon-github">
            <SiGithub className="h-5 w-5" />
          </a>
          <a href="https://www.linkedin.com/in/smriti-asthana-3518bb315/" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-primary hover:text-white transition-colors text-muted-foreground" data-testid="footer-icon-linkedin">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="https://huggingface.co/Smriti05wy" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-primary hover:text-white transition-colors text-muted-foreground" data-testid="footer-icon-hf">
            <SiHuggingface className="h-5 w-5" />
          </a>
          <a href="mailto:asthanaa.smriti96@gmail.com" className="p-2.5 rounded-full bg-white/5 hover:bg-primary hover:text-white transition-colors text-muted-foreground" data-testid="footer-icon-email">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 lg:px-24 mt-8 pt-8 border-t border-white/5 text-center">
        <p className="text-xs text-muted-foreground font-mono">
          &copy; {new Date().getFullYear()} Smriti Asthana. Built with React &amp; Tailwind.
        </p>
      </div>
    </footer>
  );
}
