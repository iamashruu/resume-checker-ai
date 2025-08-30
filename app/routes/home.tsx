import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import type { Route } from "./+types/home";
import {resumes} from "constants/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "RESUMIND" },
    { name: "description", content: "Scan your resumes with smart AI solutions!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/image/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-section">
      <div className="page-heading">
        <h1>Welcome to RESUMIND</h1>
        <p>Scan your resumes with smart AI solutions!</p>
      </div>
    </section>
    
    {resumes.length > 0 && (
        <div className="resumes-section">
          {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      )}

  </main>
}
