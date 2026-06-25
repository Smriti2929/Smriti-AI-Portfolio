import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "AI / ML",
      skills: ["PyTorch", "Scikit-learn", "LangChain", "Transformers", "Hugging Face", "NLTK", "Gensim", "Machine Learning", "NLP"],
    },
    {
      title: "Cloud",
      skills: ["AWS S3", "AWS SageMaker", "Azure App Service", "Azure Storage"],
    },
    {
      title: "DevOps",
      skills: ["Docker", "Git", "GitHub", "GitHub Actions", "CI/CD"],
    },
    {
      title: "Data",
      skills: ["NumPy", "Pandas", "Matplotlib"],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="scroll-mt-32">
      <div className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
          <span className="text-primary font-mono text-xl">02.</span> Technical Arsenal
          <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div key={idx} variants={item}>
              <Card className="glass-card glow-hover h-full transition-all duration-300">
                <CardHeader className="pb-4">
                  <CardTitle className="font-mono text-lg font-semibold tracking-tight text-white flex items-center gap-2">
                    <span className="text-primary text-sm">/</span> {cat.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-3 py-1.5 rounded bg-primary/10 text-primary/90 border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
