import { motion } from "framer-motion";
import { SiGithub } from "react-icons/si";
import { ExternalLink, Star } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

const repos = [
  {
    name: "Flight-Price-Prediction-AWS",
    description: "End-to-end ML pipeline for flight fare prediction using AWS SageMaker, S3, and Streamlit. Includes data preprocessing, feature engineering, and model deployment.",
    tech: ["Python", "Scikit-learn", "AWS SageMaker", "Streamlit"],
    link: "https://github.com/Smriti2929",
    tag: "ML",
  },
  {
    name: "Fake-Review-Detection",
    description: "NLP-based fake review classifier using TF-IDF + Logistic Regression, SVM, XGBoost. Deployed on Azure App Service with CI/CD. DistilBERT hosted on Hugging Face.",
    tech: ["Python", "NLP", "Azure", "Hugging Face", "CI/CD"],
    link: "https://github.com/Smriti2929",
    tag: "NLP",
  },
  {
    name: "Email-SMS-Spam-Classifier",
    description: "Spam detection system using TF-IDF vectorization and ML classifiers. Achieved ~97% accuracy with an interactive Streamlit web interface.",
    tech: ["Python", "Scikit-learn", "NLTK", "Streamlit"],
    link: "https://github.com/Smriti2929",
    tag: "NLP",
  },
  {
    name: "Text-Classification-IMDB",
    description: "Sentiment analysis on 16K IMDB reviews using BoW, TF-IDF, and Word2Vec feature extraction with Naïve Bayes and Random Forest classifiers.",
    tech: ["Python", "Scikit-learn", "NLTK", "Gensim"],
    link: "https://github.com/Smriti2929",
    tag: "NLP",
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

export default function GitHubRepos() {
  return (
    <section id="github-repos" className="scroll-mt-32">
      <div className="space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-primary font-mono text-xl">05.</span> More AI/ML Projects
            <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
          </h2>
          <a
            href="https://github.com/Smriti2929"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 text-sm font-mono text-primary border border-primary/30 px-4 py-2 rounded hover:bg-primary/10 transition-colors"
            data-testid="link-github-profile"
          >
            <SiGithub className="h-4 w-4" /> View All Repos
          </a>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {repos.map((repo, idx) => (
            <motion.div key={idx} variants={item} className="h-full">
              <Card className="glass-card glow-hover h-full flex flex-col group transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                      {repo.tag}
                    </span>
                    <a
                      href={repo.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`repo-link-${idx}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                  <CardTitle className="text-base font-bold group-hover:text-primary transition-colors font-mono flex items-center gap-2">
                    <SiGithub className="h-4 w-4 text-muted-foreground shrink-0" />
                    {repo.name}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground mt-2">
                    {repo.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow" />
                <CardFooter className="flex flex-wrap gap-2 pt-0">
                  {repo.tech.map((t) => (
                    <span key={t} className="text-xs font-mono text-muted-foreground bg-white/5 border border-white/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
