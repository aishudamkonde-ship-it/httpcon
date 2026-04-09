import { motion } from "motion/react";
import { Badge } from "../../components/ui/badge";
import { Shield, Target, Zap, Lock } from "lucide-react";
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

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Page Banner */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
            About HTTCON 2026
          </Badge>
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-6">
            Our Mission & Vision
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            HTTCON brings together security leaders, researchers, engineers, and innovators to explore modern threats, defensive strategies, and the future of digital trust.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-heading font-extrabold text-foreground">
                Why HTTCON Matters Now
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In an era of rapid digital transformation and evolving cyber threats, collaboration is our strongest defense. HTTCON 2026 is designed to be the catalyst for this collaboration, providing a platform for the brightest minds to share, learn, and grow together.
              </p>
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
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-[32px] overflow-hidden shadow-2xl h-64">
                    <img src="https://picsum.photos/seed/about1/400/600" alt="Conference" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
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
                    <img src="https://picsum.photos/seed/about2/400/600" alt="Networking" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
