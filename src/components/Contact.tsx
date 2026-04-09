import { motion } from "motion/react";
import { Badge } from "../../components/ui/badge";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Mail, Phone, MapPin, Send, Globe, MessageSquare } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-12"
          >
            <div>
              <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
                Get in Touch
              </Badge>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
                Have Questions? <span className="text-primary">Contact Us</span>
              </h3>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Our team is here to help you with registration, sponsorship inquiries, or any other questions you may have about CyberSec 2026.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Us</h4>
                  <p className="text-muted-foreground">info@cybersec2026.com</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Venue</h4>
                  <p className="text-muted-foreground">Global Tech Convention Center, San Francisco</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Live Chat</h4>
                  <p className="text-muted-foreground">Available 24/7 during event</p>
                </div>
              </div>
            </div>

            <Card className="rounded-[32px] border-none shadow-xl overflow-hidden h-64 relative group">
              <img
                src="https://picsum.photos/seed/map/800/400"
                alt="Map"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button className="rounded-2xl font-bold shadow-xl">
                  Open in Google Maps
                </Button>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <Card className="rounded-[40px] border-none shadow-2xl bg-background p-10 lg:p-16">
              <h4 className="text-3xl font-heading font-extrabold mb-8">Send a Message</h4>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                    <Input placeholder="John Doe" className="h-14 rounded-2xl bg-secondary/50 border-none focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                    <Input placeholder="john@example.com" className="h-14 rounded-2xl bg-secondary/50 border-none focus-visible:ring-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Subject</label>
                  <Input placeholder="Sponsorship Inquiry" className="h-14 rounded-2xl bg-secondary/50 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                  <Textarea placeholder="How can we help you?" className="min-h-[160px] rounded-2xl bg-secondary/50 border-none focus-visible:ring-primary p-4" />
                </div>
                <Button size="xl" className="w-full rounded-2xl font-bold shadow-xl shadow-primary/20 group">
                  Send Message
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
