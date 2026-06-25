import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-32">
      <div className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
          <span className="text-primary font-mono text-xl">06.</span> Experience
          <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative pl-8 md:pl-0"
        >
          <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border/50 transform -translate-x-1/2"></div>
          <div className="md:hidden absolute left-[15px] top-0 bottom-0 w-px bg-border/50"></div>

          <div className="relative md:w-1/2 md:pr-12 md:text-right md:ml-0 ml-4 group">
            <div className="absolute top-1.5 -left-[37px] md:left-auto md:-right-[55px] w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary transition-colors z-10 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>

            <div className="glass-card p-6 rounded-xl border-white/5 glow-hover transition-all">
              <h3 className="text-xl font-bold text-white mb-1">WONEGLOBAL</h3>
              <p className="font-mono text-primary text-sm mb-4">Founding Office Intern</p>
              <ul className="space-y-2 text-muted-foreground text-sm leading-relaxed md:text-right text-left list-none">
                <li>Supported startup operations and stakeholder coordination.</li>
                <li>Assisted in research, process improvement initiatives, and information management.</li>
                <li>Leveraged AI-assisted workflows and digital tools to improve productivity and operational efficiency.</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
