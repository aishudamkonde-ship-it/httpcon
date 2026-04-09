import { Shield, Twitter, Linkedin, Github, Mail, ArrowRight } from "lucide-react";
import { Input } from "../../components/ui/input";

export function Footer() {
  return (
    <footer className="bg-foreground text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tighter">
                CYBER<span className="text-primary">SEC</span>
              </span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-xs">
              The premier global gathering for cyber security excellence. Protecting the digital future since 2020.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                  <Icon className="w-5 h-5 text-white/60 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Program", "CFP", "Community", "Sponsors", "Archive", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 group">
                    <div className="w-1 h-1 rounded-full bg-primary scale-0 group-hover:scale-100 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Email Us</p>
                  <p className="text-white/80">info@cybersec2026.com</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-5 h-5 text-primary shrink-0 mt-1">📍</div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Location</p>
                  <p className="text-white/80">Global Tech Convention Center, San Francisco</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-bold">Newsletter</h4>
            <p className="text-white/60 text-sm leading-relaxed">
              Get the latest updates on speakers, sessions, and early-bird tickets.
            </p>
            <div className="relative">
              <Input 
                placeholder="Your email address" 
                className="h-14 rounded-2xl bg-white/5 border-white/10 text-white placeholder:text-white/30 pr-12 focus-visible:ring-primary" 
              />
              <button className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-primary flex items-center justify-center hover:bg-primary/80 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © 2026 CyberSec Conference. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
