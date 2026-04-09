import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import { Clock, MapPin, User } from "lucide-react";

const schedule = {
  day1: [
    { time: "09:00 AM", title: "Opening Keynote: The Future of AI in Security", speaker: "Dr. Sarah Chen", location: "Main Hall", type: "Keynote", avatar: "https://picsum.photos/seed/speaker1/100/100" },
    { time: "11:00 AM", title: "Zero Trust Architecture in Practice", speaker: "James Wilson", location: "Room 204", type: "Workshop", avatar: "https://picsum.photos/seed/speaker2/100/100" },
    { time: "01:00 PM", title: "Networking Lunch", speaker: "All Attendees", location: "Grand Plaza", type: "Breakout", avatar: "" },
    { time: "02:30 PM", title: "Cloud Native Security Deep Dive", speaker: "Alex Rivera", location: "Tech Lab", type: "Panel", avatar: "https://picsum.photos/seed/speaker4/100/100" },
  ],
  day2: [
    { time: "09:30 AM", title: "Quantum Computing & Cryptography", speaker: "Prof. Michael Schmidt", location: "Main Hall", type: "Keynote", avatar: "https://picsum.photos/seed/speaker3/100/100" },
    { time: "11:30 AM", title: "Securing the Supply Chain", speaker: "Elena Rodriguez", location: "Room 105", type: "Panel", avatar: "https://picsum.photos/seed/speaker5/100/100" },
    { time: "02:00 PM", title: "IoT Vulnerabilities Workshop", speaker: "David Park", location: "Workshop B", type: "Workshop", avatar: "https://picsum.photos/seed/speaker6/100/100" },
    { time: "04:00 PM", title: "Panel: Ethics in Cyber Warfare", speaker: "Various Experts", location: "Main Hall", type: "Panel", avatar: "" },
  ],
  day3: [
    { time: "10:00 AM", title: "Incident Response Simulation", speaker: "Security Ops Team", location: "War Room", type: "Workshop", avatar: "" },
    { time: "12:00 PM", title: "The Human Element: Social Engineering", speaker: "Rachel Foster", location: "Room 302", type: "Panel", avatar: "https://picsum.photos/seed/speaker7/100/100" },
    { time: "02:30 PM", title: "Closing Ceremony & Awards", speaker: "Conference Board", location: "Main Hall", type: "Keynote", avatar: "" },
    { time: "04:00 PM", title: "Farewell Reception", speaker: "All Attendees", location: "Rooftop Lounge", type: "Breakout", avatar: "" },
  ],
};

const typeColors = {
  Keynote: "bg-primary text-white",
  Workshop: "bg-foreground text-white",
  Panel: "bg-secondary text-secondary-foreground",
  Breakout: "bg-muted text-muted-foreground",
};

export function Schedule() {
  return (
    <section id="program" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
            Conference Program
          </Badge>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
            Explore the <span className="text-primary">Schedule</span>
          </h3>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Three days of intensive learning, sharing, and networking. Choose from over 100 sessions across 5 tracks.
          </p>
        </div>

        <Tabs defaultValue="day1" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-16 h-16 bg-background border border-border p-1.5 rounded-2xl shadow-sm sticky top-24 z-30">
            <TabsTrigger value="day1" className="rounded-xl text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Day 01</TabsTrigger>
            <TabsTrigger value="day2" className="rounded-xl text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Day 02</TabsTrigger>
            <TabsTrigger value="day3" className="rounded-xl text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Day 03</TabsTrigger>
          </TabsList>

          {Object.entries(schedule).map(([day, items]) => (
            <TabsContent key={day} value={day} className="space-y-6">
              {items.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-[24px] overflow-hidden bg-background group">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row items-stretch">
                        <div className="md:w-48 bg-secondary/50 p-8 flex flex-col justify-center items-center text-center border-r border-border/50 group-hover:bg-primary/5 transition-colors">
                          <Clock className="w-6 h-6 text-primary mb-3" />
                          <span className="font-heading font-extrabold text-2xl text-foreground">{item.time}</span>
                        </div>
                        <div className="flex-1 p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                          <div className="flex items-start gap-6">
                            {item.avatar ? (
                              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-lg">
                                <img src={item.avatar} alt={item.speaker} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                            ) : (
                              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center shrink-0">
                                <User className="w-8 h-8 text-muted-foreground" />
                              </div>
                            )}
                            <div>
                              <div className="flex flex-wrap items-center gap-3 mb-3">
                                <Badge className={cn("rounded-lg px-3 py-1 font-bold text-[10px] uppercase tracking-widest border-none", typeColors[item.type as keyof typeof typeColors])}>
                                  {item.type}
                                </Badge>
                                <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
                                  <MapPin className="w-4 h-4" />
                                  {item.location}
                                </div>
                              </div>
                              <h4 className="text-2xl font-heading font-extrabold mb-2 group-hover:text-primary transition-colors leading-tight">{item.title}</h4>
                              <p className="text-muted-foreground font-semibold flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                {item.speaker}
                              </p>
                            </div>
                          </div>
                          <Button variant="outline" className="rounded-xl font-bold border-2 hover:bg-primary hover:text-white hover:border-primary transition-all px-6">
                            Session Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
