import * as React from "react";
import { motion } from "motion/react";
import { Shield, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "../../components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "../../components/ui/sheet";
import { cn } from "../../lib/utils";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Program", href: "/program" },
  { title: "CFP", href: "/cfp" },
  { title: "Community", href: "/community" },
  { title: "Sponsors", href: "/sponsors" },
  { title: "Archive", href: "/archive" },
  { title: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white",
        isScrolled
          ? "py-3 border-b border-border shadow-sm"
          : "py-5 border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="font-heading font-extrabold text-2xl tracking-tighter text-foreground">
            HTTP<span className="text-primary">CON</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  <Link to={item.href}>
                    <NavigationMenuLink
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent hover:bg-primary/5 hover:text-primary transition-all font-semibold relative px-4 text-base",
                        location.pathname === item.href ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {item.title}
                      {location.pathname === item.href && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/register" className="hidden sm:block">
            <Button className="rounded-2xl px-6 font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Register Now
            </Button>
          </Link>

          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-xl">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] p-0">
                <div className="flex flex-col h-full bg-white">
                  <div className="p-6 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="bg-primary p-1.5 rounded-xl">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-heading font-extrabold text-xl tracking-tighter">
                        HTTP<span className="text-primary">CON</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6">
                    <nav className="flex flex-col gap-4">
                      {navItems.map((item) => (
                        <Link
                          key={item.title}
                          to={item.href}
                          className={cn(
                            "text-lg font-bold p-4 rounded-2xl transition-all",
                            location.pathname === item.href
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-secondary"
                          )}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </nav>
                  </div>
                  <div className="p-6 border-t border-border">
                    <Link to="/register">
                      <Button className="w-full rounded-2xl h-14 font-bold text-lg">
                        Register Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
