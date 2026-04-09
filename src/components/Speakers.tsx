import { motion } from "motion/react";
import { Twitter, Linkedin, Globe } from "lucide-react";

const speakers = [
  {
    name: "Dr. Sarah Chen",
    role: "Head of AI Security, CyberGuard",
    image: "https://picsum.photos/seed/speaker1/400/400",
    bio: "Pioneer in adversarial machine learning and secure AI systems.",
  },
  {
    name: "James Wilson",
    role: "Chief Architect, CloudSafe",
    image: "https://picsum.photos/seed/speaker2/400/400",
    bio: "Expert in zero-trust architectures and cloud-native security.",
  },
  {
    name: "Elena Rodriguez",
    role: "Director of Threat Intel, GlobalNet",
    image: "https://picsum.photos/seed/speaker3/400/400",
    bio: "Specialist in nation-state threat actors and supply chain defense.",
  },
  {
    name: "Alex Rivera",
    role: "Security Researcher, ZeroDay Labs",
    image: "https://picsum.photos/seed/speaker4/400/400",
    bio: "Renowned bug bounty hunter and vulnerability researcher.",
  },
];

export function Speakers() {
  return (
    <section id="speakers" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Expert Speakers</h2>
          <h3 className="text-4xl font-heading font-extrabold mb-6">Learn from the <span className="text-primary">Best</span></h3>
          <p className="text-muted-foreground text-lg">
            Our speakers are world-renowned experts, researchers, and leaders who are shaping the future of cyber security.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative mb-6 rounded-3xl overflow-hidden aspect-square">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-4">
                    <Twitter className="w-5 h-5 text-white cursor-pointer hover:scale-110 transition-transform" />
                    <Linkedin className="w-5 h-5 text-white cursor-pointer hover:scale-110 transition-transform" />
                    <Globe className="w-5 h-5 text-white cursor-pointer hover:scale-110 transition-transform" />
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{speaker.name}</h4>
              <p className="text-primary font-semibold text-sm mb-3">{speaker.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{speaker.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
