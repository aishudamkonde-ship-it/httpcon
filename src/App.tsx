import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProgramPage from "./pages/ProgramPage";
import CFPPage from "./pages/CFPPage";
import CommunityPage from "./pages/CommunityPage";
import SponsorsPage from "./pages/SponsorsPage";
import ArchivePage from "./pages/ArchivePage";
import ContactPage from "./pages/ContactPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-sans antialiased selection:bg-primary/30 selection:text-primary">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/program" element={<ProgramPage />} />
            <Route path="/cfp" element={<CFPPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/archive" element={<ArchivePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
