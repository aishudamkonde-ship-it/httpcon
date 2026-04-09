import { motion } from "motion/react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="pt-24 min-h-screen bg-secondary/30">
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-xs font-bold text-primary border-primary/20 uppercase tracking-widest mb-6">
            Registration
          </Badge>
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-6">
            Join the Future
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            Reserve your place among the leaders building the future of cybersecurity.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <Card className="rounded-[32px] border-none shadow-xl overflow-hidden">
                <CardHeader className="bg-white p-8 border-b border-border/50">
                  <CardTitle className="text-2xl font-heading font-extrabold">Participant Details</CardTitle>
                  <CardDescription>Enter your information to register for CyberSec 2026.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" placeholder="John" className="rounded-xl h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" placeholder="Doe" className="rounded-xl h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company / Organization</Label>
                    <Input id="company" placeholder="Tech Corp" className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Job Title</Label>
                    <Input id="role" placeholder="Security Engineer" className="rounded-xl h-12" />
                  </div>
                  <Button size="xl" className="w-full rounded-2xl font-bold mt-4">
                    Continue to Payment
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="rounded-[32px] border-none shadow-xl bg-primary text-white overflow-hidden">
                <CardHeader className="p-8">
                  <CardTitle className="text-2xl font-heading font-extrabold">Ticket Summary</CardTitle>
                  <CardDescription className="text-white/70">Full Conference Pass</CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold uppercase tracking-widest opacity-70">Price</span>
                    <span className="text-4xl font-heading font-extrabold">$899</span>
                  </div>
                  <div className="space-y-4 pt-6 border-t border-white/10">
                    {[
                      "All Keynotes & Sessions",
                      "Hands-on Workshops",
                      "Networking Lunches",
                      "Exclusive Gala Dinner",
                      "Certificate of Attendance",
                    ].map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
