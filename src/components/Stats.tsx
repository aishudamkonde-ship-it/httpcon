import { motion } from "motion/react";
import { Users, Calendar, Award, Shield } from "lucide-react";

const stats = [
  { label: "Attendees", value: "5,000+", icon: Users },
  { label: "Speakers", value: "120+", icon: Award },
  { label: "Workshops", value: "200+", icon: Shield },
  { label: "Days", value: "3", icon: Calendar },
];

export function Stats() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col items-center text-center p-10 rounded-[40px] bg-background border border-border/50 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <stat.icon className="w-10 h-10 text-primary group-hover:text-white" />
              </div>
              <p className="text-5xl font-heading font-extrabold mb-3 text-foreground tracking-tighter">{stat.value}</p>
              <p className="text-muted-foreground font-bold uppercase tracking-[0.2em] text-xs">{stat.label}</p>
              
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
