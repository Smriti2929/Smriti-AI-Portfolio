import { motion } from "framer-motion";
import profilePic from "@/assets/profile.jpg";

export default function About() {
  const tags = [
    "Machine Learning",
    "Generative AI",
    "NLP",
    "Retrieval-Augmented Generation (RAG)",
    "Cloud Computing",
    "MLOps",
    "AI Deployment",
    "Scalable AI Systems",
  ];

  return (
    <section id="about" className="scroll-mt-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        <div className="lg:col-span-5 relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden glass-card relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
            <img
              src={profilePic}
              alt="Smriti Asthana"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 z-20 font-mono text-primary text-sm bg-background/80 backdrop-blur-md px-3 py-1.5 rounded border border-primary/20">
              EST. 2026 // B.TECH CS(AI)
            </div>
          </div>
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/50 rounded-tl-xl -z-10" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary/50 rounded-br-xl -z-10" />
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
              <span className="text-primary font-mono text-xl">01.</span> About Me
              <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              I am a Computer Science (AI) undergraduate graduating in 2026 with experience in Machine Learning, Natural Language Processing, Cloud Deployment, and AI application development.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              My work focuses on building practical AI systems that solve real-world problems, from NLP applications and predictive analytics to cloud-hosted machine learning solutions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              I enjoy combining machine learning models with modern deployment workflows using AWS, Azure, Docker, and CI/CD practices.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-border/50">
            <h3 className="font-mono text-sm text-primary uppercase tracking-widest">Current Interests</h3>
            <div className="flex flex-wrap gap-3">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full glass border-white/5 text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
