
import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  const handleAskBleez = () => {
    setChatOpen(true);
  };

  return (
    <div className="bg-[#020817] min-h-screen">
      <Navbar />

      <main>
        <Hero onAskBleez={handleAskBleez} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer onAskBleez={handleAskBleez} />
      <ChatWidget
        open={chatOpen}
        setOpen={setChatOpen}
      />
    </div>
  );
}

export default Home;
