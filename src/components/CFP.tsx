import { motion } from "motion/react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";
import { 
  FileText, 
  ArrowRight, 
  ShieldCheck, 
  Calendar, 
  Users 
} from "lucide-react";

const topics = [
  "Advanced Persistent Threats",
  "AI & Machine Learning in Security",
  "Cloud & Infrastructure Security",
  "Cryptography & Privacy",
  "Incident Response & Forensics",
  "IoT & Embedded System Security",
  "Social Engineering & Human Factors",
  "Zero Trust Architectures",
];

export function CFP() {
  return (
    <section id="cfp" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.03]" 
           style={{ backgroundImage: `radial-gradient(circle at 2px 2px, var(--color-primary) 1px, transparent 0)`, backgroundSize: '32px 32px' }} />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
              Call for Papers
            </Badge>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
              Share Your <span className="text-primary">Expertise</span> with the World
            </h3>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              We're looking for innovative research, practical case studies, and visionary talks that push the boundaries of cyber security. Whether you're a seasoned expert or a rising star, we want to hear from you.
            </p>

            <div className="space-y-6 mb-10">
              <h4 className="text-xl font-bold flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                Topics of Interest
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {topics.map((topic) => (
                  <div key={topic} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-border/50">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-semibold">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button size="xl" className="rounded-2xl px-10 font-bold shadow-xl shadow-primary/20 group">
              Submit Your Proposal
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <Card className="rounded-[40px] border-none shadow-2xl overflow-hidden bg-foreground text-white p-10 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
              
              <h4 className="text-3xl font-heading font-extrabold mb-8 relative z-10">Important Dates</h4>
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-primary/80 mb-1">Submission Deadline</p>
                    <p className="text-xl font-bold">December 15, 2025</p>
                  </div>
                  <Badge className="ml-auto bg-primary/20 text-primary border-none">Upcoming</Badge>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <FileText className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-primary/80 mb-1">Notification of Acceptance</p>
                    <p className="text-xl font-bold">January 20, 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-primary/80 mb-1">Speaker Registration</p>
                    <p className="text-xl font-bold">February 10, 2026</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 rounded-3xl bg-white/5 border border-white/10">
                <p className="text-sm leading-relaxed opacity-80">
                  * All selected speakers receive a complimentary full-conference pass, 3 nights of accommodation, and an invitation to the exclusive Speaker Gala.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
