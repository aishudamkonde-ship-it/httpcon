import { motion } from "motion/react";
import { Badge } from "../../components/ui/badge";
import { Card, CardContent } from "../../components/ui/card";
import { Users, MessageSquare, GraduationCap, Network, Heart, Quote } from "lucide-react";

const benefits = [
  {
    title: "Global Networking",
    description: "Connect with 5,000+ security professionals from over 50 countries.",
    icon: Network,
  },
  {
    title: "Mentorship Program",
    description: "Get guidance from industry veterans and accelerate your career.",
    icon: GraduationCap,
  },
  {
    title: "Exclusive Content",
    description: "Access to private workshops, whitepapers, and recorded sessions.",
    icon: MessageSquare,
  },
];

const testimonials = [
  {
    quote: "The best security conference I've attended. The quality of speakers and networking opportunities is unmatched.",
    author: "Elena Rossi",
    role: "CISO, Global Tech",
    avatar: "https://picsum.photos/seed/test1/100/100",
  },
  {
    quote: "A must-attend event for anyone serious about staying ahead of emerging threats and technologies.",
    author: "Mark Thompson",
    role: "Security Researcher",
    avatar: "https://picsum.photos/seed/test2/100/100",
  },
];

export function Community() {
  return (
    <section id="community" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
            Our Community
          </Badge>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
            Built by the <span className="text-primary">Community</span>, for the Community
          </h3>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Join a vibrant ecosystem of security enthusiasts, researchers, and leaders dedicated to making the digital world safer.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full rounded-[32px] border-none shadow-xl bg-background hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <benefit.icon className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">{benefit.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="rounded-[40px] border-none shadow-xl bg-background p-10 relative overflow-hidden">
                <Quote className="absolute top-8 right-8 w-16 h-16 text-primary/5" />
                <CardContent className="p-0 space-y-8">
                  <p className="text-2xl font-medium leading-relaxed italic text-foreground/80">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg">
                      <img src={testimonial.avatar} alt={testimonial.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground font-semibold">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 p-12 rounded-[40px] bg-primary text-white text-center relative overflow-hidden shadow-2xl shadow-primary/30"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <Heart className="w-12 h-12 mx-auto mb-6 text-white/80" />
            <h4 className="text-3xl font-heading font-extrabold mb-4">Ready to Join Us?</h4>
            <p className="text-xl opacity-80 max-w-2xl mx-auto mb-10">
              Become part of the most influential security community. Register today and secure your spot at CyberSec 2026.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <Users className="w-5 h-5" />
                <span className="font-bold">50,000+ Members</span>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <MessageSquare className="w-5 h-5" />
                <span className="font-bold">Active Discord</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
