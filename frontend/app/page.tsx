import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <Hero />
        <About />
        <PortfolioShowcase />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
      <CommandPalette />
    </>
  );
}
