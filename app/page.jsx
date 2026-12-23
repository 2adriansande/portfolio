import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import Card from "@/components/Card";
import Contact from "@/components/Contact";
import ProjectCard from "@/components/ProjectCard";
import Skills from "@/components/Skills";
import Socials from "@/components/Socials";
import { Heading, Tags } from "@/components/ui";
import { ME, PROJECTS } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      <Card className="flex flex-col-reverse overflow-hidden !bg-[#0B1F3A] !p-0 text-white sm:flex-row md:col-span-2 lg:col-span-4">
        <div className="flex flex-col justify-center p-6 sm:w-1/2 sm:p-10">
          <p className="text-xl font-semibold">{ME.name}</p>
          <p className="mb-6 text-blue-300">{ME.title}</p>
          <h1 className="lead text-4xl font-bold leading-none tracking-tight lg:text-6xl">Turning Ideas Into Digital Experiences.</h1>
          <p className="mt-4 max-w-md text-slate-300">{ME.intro}</p>
          <Link href="/projects" className="btn mt-6 self-start bg-white text-[#0B1F3A]">See my work</Link>
        </div>
        {/* Photo space on the right, so text never covers your face */}
        <div className="relative min-h-[360px] bg-[#142D4E] sm:min-h-[520px] sm:w-1/2">
          {ME.photo
            ? <img src={ME.photo} alt={ME.name} className="absolute inset-0 h-full w-full object-cover object-top" />
            : <p className="absolute inset-0 flex items-center justify-center text-slate-300">Your photo</p>}
        </div>
      </Card>
      <Card className="md:col-span-2">
        <Heading>About me</Heading><p className="mb-3 opacity-75">{ME.bio}</p><Tags items={ME.interests} />
        <Link href="/about" className="mt-3 inline-block font-semibold text-[#3B82F6] underline">Read more about me</Link>
      </Card>
      <Card><MapPin size={32} className="float" /><p className="mt-6 text-sm opacity-70">Based in</p><p className="text-xl font-semibold">{ME.location}</p></Card>
      <Card><Heading>Find me</Heading><Socials className="rounded-2xl bg-white p-4 hover:bg-[#3B82F6] hover:text-white" /></Card>
      <Card className="md:col-span-2 lg:col-span-3 lg:row-span-2">
        <div className="flex items-baseline justify-between"><Heading>Featured projects</Heading><Link href="/projects" className="text-sm text-[#3B82F6] underline">All projects</Link></div>
        <div className="grid gap-3 sm:grid-cols-2">{PROJECTS.slice(0, 2).map((p) => <ProjectCard key={p.title} project={p} />)}</div>
      </Card>
      <Card className="!bg-[#142D4E] text-white">
        <Heading>Currently working on</Heading>
        <ul className="space-y-3">{ME.now.map((x) => <li key={x} className="flex gap-2"><ArrowRight size={18} className="shrink-0 text-[#3B82F6]" />{x}</li>)}</ul>
      </Card>
      <Contact />
      <Skills className="md:col-span-2 lg:col-span-4" />
    </div>
  );
}