import { motion } from "motion/react";
import { Shield, Target, Zap, Lock } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";

const features = [
  {
    title: "Advanced Threat Intelligence",
    description: "Deep dive into the latest attack vectors and defense strategies with global experts.",
    icon: Shield,
  },
  {
    title: "Hands-on Workshops",
    description: "Practical sessions covering everything from cloud security to hardware hacking.",
    icon: Target,
  },
  {
    title: "Networking Opportunities",
    description: "Connect with thousands of peers and industry leaders in our dedicated networking zones.",
    icon: Zap,
  },
  {
    title: "Exclusive Certifications",
    description: "Earn recognized credits and certifications through our specialized training tracks.",
    icon: Lock,
  },
];

export function About() {
  return (
    <section id="about" className="py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div>
              <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
                About CyberSec 2026
              </Badge>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
                The Premier Gathering for <span className="text-primary">Cyber Security</span> Excellence
              </h3>
              <p className="text-xl text-muted-foreground leading-relaxed">
                CyberSec 2026 is more than just a conference. It's a global movement dedicated to securing our shared digital future. We bring together the brightest minds in the industry to share knowledge, challenge assumptions, and build a more resilient world.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-[32px] overflow-hidden shadow-2xl h-64">
                  <img
                    src="https://picsum.photos/seed/conf1/400/600"
                    alt="Conference"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <Card className="rounded-[32px] bg-primary text-white border-none shadow-xl p-8">
                  <p className="text-4xl font-heading font-extrabold mb-2">5,000+</p>
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80">Global Attendees</p>
                </Card>
              </div>
              <div className="space-y-4 pt-12">
                <Card className="rounded-[32px] bg-foreground text-white border-none shadow-xl p-8">
                  <p className="text-4xl font-heading font-extrabold mb-2">120+</p>
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80">Expert Speakers</p>
                </Card>
                <div className="rounded-[32px] overflow-hidden shadow-2xl h-64">
                  <img
                    src="https://picsum.photos/seed/conf2/400/600"
                    alt="Networking"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
            {/* Decorative glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 rounded-full blur-[120px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
