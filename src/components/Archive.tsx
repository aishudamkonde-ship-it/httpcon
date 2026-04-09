import { motion } from "motion/react";
import { Badge } from "../../components/ui/badge";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Play, Image as ImageIcon, ExternalLink } from "lucide-react";

const pastEvents = [
  {
    year: "2025",
    theme: "The Age of AI Defense",
    location: "Singapore",
    image: "https://picsum.photos/seed/archive2025/600/400",
    stats: "4,200 Attendees • 80 Speakers",
  },
  {
    year: "2024",
    theme: "Securing the Cloud Continuum",
    location: "London",
    image: "https://picsum.photos/seed/archive2024/600/400",
    stats: "3,500 Attendees • 65 Speakers",
  },
  {
    year: "2023",
    theme: "Zero Trust: From Hype to Reality",
    location: "San Francisco",
    image: "https://picsum.photos/seed/archive2023/600/400",
    stats: "2,800 Attendees • 50 Speakers",
  },
];

export function Archive() {
  return (
    <section id="archive" className="py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
              Event Archive
            </Badge>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
              Relive the <span className="text-primary">Legacy</span>
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore highlights, keynotes, and photo galleries from our previous conferences around the world.
            </p>
          </div>
          <Button size="lg" variant="outline" className="rounded-2xl font-bold border-2 px-8">
            View All Past Events
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pastEvents.map((event, index) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group rounded-[32px] border-none shadow-xl overflow-hidden bg-background hover:shadow-2xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.theme}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-primary text-white text-lg font-bold px-4 py-1 rounded-xl shadow-lg">
                      {event.year}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-primary transition-colors cursor-pointer">
                        <Play className="w-5 h-5 fill-current" />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-primary transition-colors cursor-pointer">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-8">
                  <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2">{event.location}</p>
                  <h4 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{event.theme}</h4>
                  <div className="flex items-center justify-between pt-6 border-t border-border">
                    <span className="text-sm font-semibold text-muted-foreground">{event.stats}</span>
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
