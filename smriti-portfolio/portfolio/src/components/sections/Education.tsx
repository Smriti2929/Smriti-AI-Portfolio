import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-32">
      <div className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
          <span className="text-primary font-mono text-xl">07.</span> Education
          <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6 rounded-xl border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:bg-primary/10 transition-colors"></div>
            <h3 className="text-xl font-bold text-white mb-2">B.Tech Computer Science &amp; Engineering (AI)</h3>
            <p className="font-mono text-primary text-sm mb-2">Galgotias College of Engineering and Technology</p>
            <p className="font-mono text-muted-foreground text-xs mb-4">Nov 2022 &ndash; Jun 2026</p>
            <div className="inline-flex items-center px-3 py-1 rounded bg-white/5 border border-white/10 font-mono text-sm text-white">
              CGPA: 7.3
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-6 rounded-xl border-white/5 relative overflow-hidden group hover:border-primary/30 transition-colors flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:bg-primary/10 transition-colors"></div>
            <h3 className="text-xl font-bold text-white mb-4">High School (CBSE)</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-muted-foreground text-sm">Class XII</span>
                <span className="font-mono font-bold text-white">89.9%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Class X</span>
                <span className="font-mono font-bold text-white">94.4%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
