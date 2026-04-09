import { Contact } from "../components/Contact";
import { Badge } from "../../components/ui/badge";

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
            Get in Touch
          </Badge>
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            Have questions? We're here to help. Reach out to our team for support, sponsorship inquiries, or general information.
          </p>
        </div>
      </section>
      
      <Contact />
    </div>
  );
}
