import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../../components/ui/button";
import { 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  Shield,
  Zap,
  Award
} from "lucide-react";
import { Badge } from "../../components/ui/badge";

const speakers = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    role: "AI Security Expert",
    image: "https://picsum.photos/seed/speaker1/600/800",
    topic: "Neural Defense"
  },
  {
    id: 2,
    name: "James Wilson",
    role: "Zero Trust Lead",
    image: "https://picsum.photos/seed/speaker2/600/800",
    topic: "Zero Trust Architecture"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Cloud Security Architect",
    image: "https://picsum.photos/seed/speaker3/600/800",
    topic: "Cloud Native Security"
  },
  {
    id: 4,
    name: "Alex Rivera",
    role: "Threat Intel Analyst",
    image: "https://picsum.photos/seed/speaker4/600/800",
    topic: "Advanced Persistent Threats"
  }
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 207,
    hours: 11,
    mins: 45,
    secs: 23
  });

  // Simple countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nextSpeaker = () => {
    setCurrentIndex((prev) => (prev + 1) % speakers.length);
  };

  const prevSpeaker = () => {
    setCurrentIndex((prev) => (prev - 1 + speakers.length) % speakers.length);
  };

  return (
    <section id="home" className="relative min-h-screen bg-[#154673] flex items-center pt-32 pb-20 overflow-hidden text-white">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-[#156DA6]/20 rounded-full blur-[120px] translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#156DA6]/10 rounded-full blur-[120px] -translate-x-1/4" />
        
        {/* Starry Background Effect */}
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '64px 64px' 
          }} 
        />

        {/* Orbital Lines */}
        <div className="absolute top-1/2 right-1/4 w-[1000px] h-[1000px] border border-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute top-1/2 right-1/4 w-[700px] h-[700px] border border-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute top-[20%] right-[15%] w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
        <div className="absolute bottom-[20%] right-[35%] w-1.5 h-1.5 bg-white/50 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Content (5/12) */}
          <div className="lg:col-span-5 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Cyber Security Conference 2026</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-heading font-extrabold tracking-tight leading-[1.1] mb-4">
                Protecting the <br />
                <span className="text-primary">Digital Future</span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white/80 mb-6">
                Secure. Connect. Learn.
              </h2>
              
              <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg">
                The premier gathering for security leaders, researchers, and innovators. Explore modern threats, defensive strategies, and the future of digital trust.
              </p>

              {/* Event Meta Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Date</p>
                    <p className="text-sm font-bold">March 14–16, 2026</p>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Venue</p>
                    <p className="text-sm font-bold">Tech Center</p>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Attendees</p>
                    <p className="text-sm font-bold">5,000+</p>
                  </div>
                </div>
              </div>

              {/* CTA Box */}
              <div className="bg-white p-2 rounded-[24px] inline-flex flex-col sm:flex-row gap-2 shadow-2xl">
                <Button size="xl" className="rounded-[18px] px-8 bg-[#156DA6] hover:bg-[#156DA6]/90 text-white font-bold h-14">
                  Register Now
                </Button>
                <Button size="xl" variant="ghost" className="rounded-[18px] px-8 text-[#156DA6] hover:bg-[#156DA6]/5 font-bold h-14">
                  View Program
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Grid (7/12) */}
          <div className="lg:col-span-7 relative">
            
            {/* Live Badge */}
            <div className="absolute top-0 right-0 z-30">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-3 py-1 rounded-full flex items-center gap-2 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                LIVE
              </Badge>
            </div>

            {/* Speaker Cards Grid */}
            <div className="flex items-center justify-center gap-6 py-10">
              {speakers.slice(currentIndex, currentIndex + 3).map((speaker, idx) => (
                <motion.div
                  key={speaker.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative rounded-[32px] overflow-hidden shadow-2xl group ${
                    idx === 1 ? 'w-72 h-[420px] z-20' : 'w-64 h-[380px] opacity-60 scale-95'
                  }`}
                >
                  <img 
                    src={speaker.image} 
                    alt={speaker.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-xs font-bold text-primary mb-1">{speaker.topic}</p>
                    <h4 className="text-xl font-bold mb-0.5">{speaker.name}</h4>
                    <p className="text-xs text-white/60">{speaker.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-end gap-3 mt-4 pr-10">
              <button 
                onClick={prevSpeaker}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextSpeaker}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Row: Countdown & Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-end">
              
              {/* Event Countdown */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Event Countdown</span>
                </div>
                <div className="flex gap-3">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hours', value: timeLeft.hours },
                    { label: 'Mins', value: timeLeft.mins },
                    { label: 'Secs', value: timeLeft.secs }
                  ].map((item) => (
                    <div key={item.label} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3 w-20 text-center">
                      <p className="text-2xl font-bold text-primary leading-none mb-1">{item.value.toString().padStart(2, '0')}</p>
                      <p className="text-[8px] font-bold uppercase tracking-widest text-white/40">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Speakers Badge */}
              <div className="flex justify-end">
                <div className="bg-white p-2 rounded-2xl flex items-center gap-4 shadow-2xl">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                        <img src={`https://picsum.photos/seed/avatar${i}/100/100`} alt="Avatar" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <div className="pr-4">
                    <p className="text-sm font-bold text-[#154673]">10K+</p>
                    <p className="text-[10px] font-bold text-[#154673]/60">Speakers</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
