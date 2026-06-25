import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Calendar, Building2 } from "lucide-react";

export default function Publications() {
  return (
    <section id="publications" className="scroll-mt-32">
      <div className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
          <span className="text-primary font-mono text-xl">04.</span> Research Publication
          <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card border-primary/20 glow-hover transition-all duration-300 rounded-2xl relative overflow-hidden group p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -z-10 rounded-full" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-9 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-primary uppercase tracking-widest">Peer-Reviewed Paper</span>
                    <h3 className="text-xl md:text-2xl font-bold text-white leading-snug">
                      Fake Review Detection in E-Commerce: A Critical Review of Robustness, Generalization, and Deployment Challenges
                    </h3>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed text-sm md:text-base pl-16">
                  Published review paper analyzing machine learning, NLP, transformer-based approaches, robustness challenges, and deployment considerations in fake review detection systems.
                </p>

                <div className="pl-16 flex flex-wrap gap-4 text-sm text-muted-foreground font-mono">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-primary" />
                    IJERCSE
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    Volume 13 &middot; Issue 05 &middot; May 2026
                  </span>
                </div>

                <div className="pl-16 flex flex-wrap gap-2">
                  {["Machine Learning", "NLP", "Transformers", "DistilBERT", "Fake Review Detection", "Deployment"].map((tag) => (
                    <span key={tag} className="text-xs font-mono px-3 py-1 rounded bg-primary/10 text-primary/90 border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pl-16 pt-2">
                  <a
                    href="https://ijercse.com/fake-review-detection-ecommerce.php"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-primary hover:text-primary/80 border border-primary/30 px-5 py-2.5 rounded-lg hover:bg-primary/10 transition-all group-hover:border-primary/50"
                    data-testid="link-publication"
                  >
                    View Publication <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-3 bg-background/40 border border-white/5 rounded-xl p-5 space-y-4">
                <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-wider border-b border-white/5 pb-2">Details</h4>
                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <span className="text-muted-foreground block mb-0.5">Journal</span>
                    <span className="text-white font-semibold">IJERCSE</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block mb-0.5">Volume</span>
                    <span className="text-white font-semibold">13, Issue 05</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block mb-0.5">Published</span>
                    <span className="text-white font-semibold">May 2026</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block mb-0.5">Type</span>
                    <span className="text-primary font-semibold">Review Paper</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
