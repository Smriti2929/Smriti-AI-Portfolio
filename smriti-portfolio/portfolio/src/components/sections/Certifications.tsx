import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export default function Certifications() {
  const certs = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "Oct 2025 – Oct 2027",
      credential: "103012803OCI25AICFA",
      link: null,
    },
    {
      title: "AWS Academy Graduate — Machine Learning for Natural Language Processing",
      issuer: "Amazon Web Services",
      date: "Apr 2026",
      credential: null,
      link: "https://www.credly.com/go/aV2N3gD5",
    },
    {
      title: "Supervised Machine Learning: Regression and Classification",
      issuer: "DeepLearning.AI & Stanford University",
      date: "Aug 2025",
      credential: "WDSBDOPQ08NC",
      link: null,
    },
    {
      title: "McKinsey Forward Program",
      issuer: "McKinsey & Company",
      date: "2025",
      credential: null,
      link: null,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="certifications" className="scroll-mt-32">
      <div className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
          <span className="text-primary font-mono text-xl">08.</span> Certifications
          <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {certs.map((cert, idx) => (
            <motion.div key={idx} variants={item} className="h-full">
              <Card className="glass-card glow-hover h-full flex flex-col group transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="mb-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base font-bold leading-snug text-white group-hover:text-primary transition-colors">
                    {cert.title}
                  </CardTitle>
                  <CardDescription className="font-mono text-xs text-muted-foreground mt-2">
                    {cert.issuer} &middot; {cert.date}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-0 mt-auto">
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-primary hover:text-primary/80 font-mono inline-flex items-center gap-1.5 transition-colors"
                      data-testid={`link-cert-${idx}`}
                    >
                      View Badge <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : cert.credential ? (
                    <span className="text-xs text-white/50 font-mono break-all bg-white/5 px-2 py-1 rounded w-full">
                      ID: {cert.credential}
                    </span>
                  ) : (
                    <span className="text-xs text-white/30 font-mono italic">Completed</span>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
