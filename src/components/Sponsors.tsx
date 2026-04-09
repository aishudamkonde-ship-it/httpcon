import { motion } from "motion/react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";

const tiers = [
  {
    name: "Platinum Sponsors",
    size: "lg",
    sponsors: [
      { name: "TechGuard", logo: "https://picsum.photos/seed/tg/300/150", tier: "Platinum" },
      { name: "SecureNet", logo: "https://picsum.photos/seed/sn/300/150", tier: "Platinum" },
      { name: "CyberShield", logo: "https://picsum.photos/seed/cs/300/150", tier: "Platinum" },
    ],
  },
  {
    name: "Gold Sponsors",
    size: "md",
    sponsors: [
      { name: "DataLock", logo: "https://picsum.photos/seed/dl/200/100", tier: "Gold" },
      { name: "CloudDefend", logo: "https://picsum.photos/seed/cd/200/100", tier: "Gold" },
      { name: "InfraSec", logo: "https://picsum.photos/seed/is/200/100", tier: "Gold" },
      { name: "NetArmor", logo: "https://picsum.photos/seed/na/200/100", tier: "Gold" },
    ],
  },
  {
    name: "Silver Sponsors",
    size: "sm",
    sponsors: [
      { name: "ByteSafe", logo: "https://picsum.photos/seed/bs/150/80", tier: "Silver" },
      { name: "CodeGuard", logo: "https://picsum.photos/seed/cg/150/80", tier: "Silver" },
      { name: "WebSecure", logo: "https://picsum.photos/seed/ws/150/80", tier: "Silver" },
      { name: "AppLock", logo: "https://picsum.photos/seed/al/150/80", tier: "Silver" },
      { name: "ThreatStop", logo: "https://picsum.photos/seed/ts/150/80", tier: "Silver" },
      { name: "FireWall", logo: "https://picsum.photos/seed/fw/150/80", tier: "Silver" },
    ],
  },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
            Our Partners
          </Badge>
          <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-8 leading-tight text-foreground">
            Supported by Industry <span className="text-primary">Leaders</span>
          </h3>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are proud to partner with the world's most innovative companies dedicated to advancing cyber security.
          </p>
        </div>

        <div className="space-y-24">
          {tiers.map((tier) => (
            <div key={tier.name}>
              <div className="flex items-center gap-6 mb-12">
                <h4 className="text-2xl font-heading font-extrabold whitespace-nowrap">{tier.name}</h4>
                <div className="h-px bg-border flex-1" />
              </div>
              <div className={cn(
                "grid gap-8 items-center justify-center",
                tier.size === "lg" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : 
                tier.size === "md" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : 
                "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
              )}>
                {tier.sponsors.map((sponsor, index) => (
                  <motion.div
                    key={sponsor.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Card className="group relative rounded-3xl border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden bg-background">
                      <CardContent className={cn(
                        "flex items-center justify-center p-8 grayscale group-hover:grayscale-0 transition-all duration-500",
                        tier.size === "lg" ? "h-48" : tier.size === "md" ? "h-36" : "h-24"
                      )}>
                        <img
                          src={sponsor.logo}
                          alt={sponsor.name}
                          className="max-w-full max-h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </CardContent>
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[40px] bg-secondary/50 border border-border text-center"
        >
          <h4 className="text-2xl font-heading font-extrabold mb-4">Become a Sponsor</h4>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Showcase your brand to 5,000+ security professionals and decision-makers. Download our sponsorship prospectus for more details.
          </p>
          <Button size="xl" variant="outline" className="rounded-2xl px-10 font-bold border-2 hover:bg-primary hover:text-white hover:border-primary transition-all">
            Download Prospectus
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
