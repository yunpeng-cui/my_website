import { Masthead } from "@/components/Masthead";
import { Intro } from "@/components/Intro";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SectionNav } from "@/components/SectionNav";

export default function Home() {
  return (
    <>
      <SectionNav />
      <div className="page">
        <Masthead />
        <Intro />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
