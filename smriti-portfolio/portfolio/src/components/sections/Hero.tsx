import { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { SiGithub } from "react-icons/si";
import { Download, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "@/assets/profile.jpg";
import { useTheme } from "@/hooks/use-theme";

function AnimatedCounter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const spring = useSpring(0, { duration: 2000, bounce: 0 });
  const display = useTransform(spring, (current) => Math.round(current).toString());

  useEffect(() => {
    if (inView) {
      spring.set(to);
    }
  }, [inView, spring, to]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const { theme } = useTheme();
  const titles = [
    "AI Engineer",
    "Machine Learning Engineer",
    "NLP Engineer",
    "Cloud & Applied AI Enthusiast",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const numNodes = Math.min(60, Math.floor(window.innerWidth / 20));

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = document.documentElement.classList.contains("dark");
      ctx.fillStyle = isDark ? "rgba(139, 92, 246, 0.5)" : "rgba(109, 60, 230, 0.4)";
      ctx.strokeStyle = isDark ? "rgba(139, 92, 246, 0.15)" : "rgba(109, 60, 230, 0.12)";

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-50"
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-mono text-primary tracking-widest text-sm uppercase"
              >
                // Hello World
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-tight">
                Smriti <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Asthana</span>
              </h1>

              <div className="h-12 flex items-center">
                <p className="text-2xl md:text-3xl font-light text-muted-foreground font-mono">
                  &gt; <span className="text-foreground">{titles[titleIndex]}</span>
                  <span className="animate-pulse">_</span>
                </p>
              </div>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Building intelligent AI systems using Machine Learning, NLP, Cloud Platforms, and scalable deployment pipelines.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="font-mono font-bold" data-testid="btn-view-projects">
                <a href="#projects">View Projects</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-mono border-primary/50 text-primary hover:bg-primary/10" data-testid="btn-contact-hero">
                <a href="#contact">Contact Me</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-mono border-border hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-colors"
                data-testid="btn-download-resume"
              >
                <a href="/resume.pdf" download="Smriti_Asthana_Resume.pdf">
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className="h-11 w-11 border-border hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-colors" data-testid="btn-github-hero">
                <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer">
                  <SiGithub className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className="h-11 w-11 border-border hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-colors" data-testid="btn-linkedin-hero">
                <a href="https://www.linkedin.com/in/smriti-asthana-3518bb315/" target="_blank" rel="noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-border/50">
              {[
                { value: 3, suffix: "+", label: "AI/ML Projects" },
                { value: 1, suffix: "", label: "Research Publication" },
                { value: 3, suffix: "+", label: "Industry Certifications" },
                { value: 2026, suffix: "", label: "Graduate" },
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-3xl font-bold text-foreground flex items-center">
                    <AnimatedCounter to={stat.value} />
                    {stat.suffix}
                  </h4>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-[100px] animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-blue-400/20 animate-[spin_15s_linear_infinite_reverse]"></div>

              <img
                src={profilePic}
                alt="Smriti Asthana"
                className="relative w-full h-full object-cover object-top rounded-full border-2 border-primary/40 shadow-[0_0_40px_rgba(139,92,246,0.4)] z-10 p-1 bg-background/50 backdrop-blur-sm"
                data-testid="img-hero-profile"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
