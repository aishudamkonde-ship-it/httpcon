import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Stats } from "../components/Stats";
import { Schedule } from "../components/Schedule";
import { CFP } from "../components/CFP";
import { Community } from "../components/Community";
import { Sponsors } from "../components/Sponsors";
import { Archive } from "../components/Archive";
import { Contact } from "../components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Stats />
      <About />
      <Schedule />
      <CFP />
      <Community />
      <Sponsors />
      <Archive />
      <Contact />
    </div>
  );
}
