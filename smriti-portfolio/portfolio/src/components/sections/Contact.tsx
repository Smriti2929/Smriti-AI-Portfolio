import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Loader2, Linkedin, CheckCircle } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const form = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: { name: "", email: "", message: "" } });

  const onSubmit = (data: FormValues) => {
    setSending(true);
    const subject = encodeURIComponent(`Portfolio Contact from ${data.name}`);
    const body = encodeURIComponent(`Hi Smriti,\n\nName: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`);
    window.location.href = `mailto:asthanaa.smriti96@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => { setSending(false); setSubmitted(true); form.reset(); toast({ title: "Email client opened!" }); }, 800);
  };

  return (
    <section id="contact" className="scroll-mt-32">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl block mb-2">09. What's Next?</span>
            Let's Connect
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light">I'm currently looking for new opportunities in AI/ML and Cloud Engineering. My inbox is always open.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-7 glass-card p-8 rounded-2xl border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -z-10 rounded-full" />
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center h-full py-12 space-y-4 text-center">
                <CheckCircle className="h-16 w-16 text-primary" />
                <h3 className="text-xl font-bold">Email client opened!</h3>
                <Button variant="outline" onClick={() => setSubmitted(false)}>Send another message</Button>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} className="bg-background/50 border-white/10 focus-visible:ring-primary/50 text-white placeholder:text-white/20" /></FormControl><FormMessage className="font-mono text-xs" /></FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Email</FormLabel><FormControl><Input placeholder="john@example.com" {...field} className="bg-background/50 border-white/10 focus-visible:ring-primary/50 text-white placeholder:text-white/20" /></FormControl><FormMessage className="font-mono text-xs" /></FormItem>
                  )} />
                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem><FormLabel className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Message</FormLabel><FormControl><Textarea placeholder="Your message here..." className="min-h-[120px] resize-none bg-background/50 border-white/10 focus-visible:ring-primary/50 text-white placeholder:text-white/20" {...field} /></FormControl><FormMessage className="font-mono text-xs" /></FormItem>
                  )} />
                  <Button type="submit" className="w-full font-mono font-bold tracking-wide" disabled={sending}>
                    {sending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending...</> : "Send Message"}
                  </Button>
                </form>
              </Form>
            )}
          </div>
          <div className="md:col-span-5 flex flex-col justify-center space-y-6">
            {[
              { href: "mailto:asthanaa.smriti96@gmail.com", icon: <Mail className="h-5 w-5 text-primary" />, label: "Email", text: "asthanaa.smriti96@gmail.com" },
              { href: "https://github.com/Smriti2929", icon: <SiGithub className="h-5 w-5 text-primary" />, label: "GitHub", text: "Smriti2929" },
              { href: "https://www.linkedin.com/in/smriti-asthana-3518bb315/", icon: <Linkedin className="h-5 w-5 text-primary" />, label: "LinkedIn", text: "Smriti Asthana" },
            ].map((item) => (
              <a key={item.label} href={item.href} target={item.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" className="flex items-center gap-4 group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/20 transition-all">{item.icon}</div>
                <div><h4 className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</h4><p className="text-white text-sm">{item.text}</p></div>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
