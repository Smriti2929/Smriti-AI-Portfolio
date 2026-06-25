import { motion } from "framer-motion";
import { SiGithub, SiHuggingface } from "react-icons/si";
import { ExternalLink, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-32">
      <div className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
          <span className="text-primary font-mono text-xl">03.</span> Featured Work
          <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
        </h2>

        <div className="space-y-12">
          {/* Featured Project 1 — Flight Price Prediction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Card className="glass-card glow-hover transition-all duration-300 border-primary/30 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2">
                <div className="lg:col-span-8 p-6 lg:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-primary text-sm uppercase tracking-wider">Featured Project</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Flight Price Prediction (AWS Based)</h3>
                  <p className="font-mono text-primary/80 text-sm mb-6">AWS SageMaker &middot; End-to-End ML Pipeline</p>

                  <div className="bg-background/50 backdrop-blur border border-white/5 p-5 rounded-lg mb-6 shadow-inner text-muted-foreground leading-relaxed">
                    Developed an end-to-end machine learning pipeline for flight fare prediction using AWS SageMaker. Performed data preprocessing, feature engineering, model training, evaluation, and deployment. Utilized AWS S3 for storage and created an interactive Streamlit interface for real-time flight price predictions.
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {["Python", "Scikit-learn", "AWS SageMaker", "AWS S3", "Streamlit"].map((tech) => (
                      <span key={tech} className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 flex-wrap">
                    <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors" data-testid="proj1-github">
                      <SiGithub className="h-5 w-5" /> GitHub
                    </a>
                    <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors" data-testid="proj1-demo">
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-4 bg-background/30 rounded-r-xl border-l border-white/5 p-6 flex flex-col justify-center space-y-4">
                  <h4 className="font-mono text-sm text-white border-b border-white/10 pb-2">Key Features</h4>
                  <ul className="space-y-3 font-mono text-xs text-muted-foreground">
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> AWS SageMaker</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> AWS S3 Storage</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> Model Deployment</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> Feature Engineering</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> Streamlit UI</li>
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Featured Project 2 — Fake Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <Card className="glass-card glow-hover transition-all duration-300 border-primary/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-2">
                <div className="lg:col-span-8 p-6 lg:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-primary text-sm uppercase tracking-wider">Featured Project</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Fake Reviews Detection System</h3>
                  <p className="font-mono text-primary/80 text-sm mb-6">Azure Deployed &middot; ~88% Accuracy &middot; CI/CD</p>

                  <div className="bg-background/50 backdrop-blur border border-white/5 p-5 rounded-lg mb-6 shadow-inner text-muted-foreground leading-relaxed">
                    Built and deployed an NLP-based fake review detection system using TF-IDF, Logistic Regression, SVM, and XGBoost. Achieved approximately 88% accuracy and deployed on Azure App Service with CI/CD integration. Integrated DistilBERT experiments through Hugging Face for scalable inference.
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {["Python", "Scikit-learn", "Hugging Face", "Azure", "Streamlit"].map((tech) => (
                      <span key={tech} className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 flex-wrap">
                    <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors" data-testid="proj2-github">
                      <SiGithub className="h-5 w-5" /> GitHub
                    </a>
                    <a href="https://huggingface.co/Smriti05wy/fake-review-distilbert" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors" data-testid="proj2-hf">
                      <SiHuggingface className="h-5 w-5" /> Hugging Face <ExternalLink className="h-4 w-4" />
                    </a>
                    <a href="https://ijercse.com/fake-review-detection-ecommerce.php" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors" data-testid="proj2-paper">
                      <FileText className="h-4 w-4" /> Research Paper
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-4 bg-background/30 rounded-r-xl border-l border-white/5 p-6 flex flex-col justify-center space-y-4">
                  <h4 className="font-mono text-sm text-white border-b border-white/10 pb-2">Key Features</h4>
                  <ul className="space-y-3 font-mono text-xs text-muted-foreground">
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> Azure Deployment</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> CI/CD Pipeline</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> NLP Pipeline</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> DistilBERT</li>
                    <li className="flex items-center gap-2"><span className="text-primary">&gt;</span> TF-IDF</li>
                  </ul>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Project 3 — Email/SMS Spam */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="glass-card glow-hover transition-all duration-300 h-full flex flex-col group">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2.5 bg-primary/10 rounded border border-primary/20 text-primary">
                      <span className="font-mono font-bold">NLP</span>
                    </div>
                    <div className="flex gap-3">
                      <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors" data-testid="proj3-github">
                        <SiGithub className="h-5 w-5" />
                      </a>
                      <a href="https://github.com/Smriti2929" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors" data-testid="proj3-demo">
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">Email/SMS Spam Classifier</CardTitle>
                  <CardDescription className="text-primary/80 font-mono text-xs">~97% Accuracy</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Built an NLP-powered spam detection system using text preprocessing, TF-IDF vectorization, and machine learning models. Achieved approximately 97% classification accuracy and deployed using Streamlit.
                  </p>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 pt-4">
                  {["Python", "Scikit-learn", "NLTK", "Streamlit"].map((tech) => (
                    <span key={tech} className="text-xs font-mono text-muted-foreground bg-white/5 border border-white/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </CardFooter>
              </Card>
            </motion.div>

            {/* Placeholder card — view all on GitHub */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="glass-card border-dashed border-white/10 h-full flex flex-col items-center justify-center p-8 text-center group hover:border-primary/30 transition-colors">
                <SiGithub className="h-12 w-12 text-muted-foreground mb-4 group-hover:text-primary transition-colors" />
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">More Projects</h3>
                <p className="text-muted-foreground text-sm mb-6">Explore all AI/ML repositories on GitHub</p>
                <a
                  href="https://github.com/Smriti2929"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono text-primary hover:text-primary/80 border border-primary/30 px-4 py-2 rounded hover:bg-primary/10 transition-colors"
                  data-testid="link-view-all-github"
                >
                  View All <ExternalLink className="h-4 w-4" />
                </a>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
