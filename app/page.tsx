import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import ResumeDownload from "@/components/ResumeDownload";
import PersonalContent from "@/components/PersonalContent";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <ScrollyCanvas />
      <PersonalContent />
      <Projects />
      <ResumeDownload />
      <Contact />
    </main>
  );
}
