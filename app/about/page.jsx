import Card from "@/components/Card";
import Skills from "@/components/Skills";
import { Avatar, Heading, Tags } from "@/components/ui";
import { ME, TIMELINE } from "@/data/portfolio";

export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Card className="!bg-[#0B1F3A] text-white sm:!p-10 md:col-span-2">
        <Avatar /><h1 className="lead mt-6 text-4xl font-bold sm:text-5xl">Hello, I’m {ME.name}.</h1>
        <p className="mt-3 max-w-xl text-slate-300">{ME.intro} {ME.bio}</p>
      </Card>
      {Object.entries(TIMELINE).map(([title, items]) => (
        <Card key={title}>
          <Heading>{title}</Heading>
          <ol className="space-y-4 border-l-2 border-[#3B82F6] pl-4">
            {items.map(([role, detail]) => <li key={role}><p className="font-semibold">{role}</p><p className="text-sm opacity-70">{detail}</p></li>)}
          </ol>
        </Card>
      ))}
      <Card><Heading>Personal interests</Heading><Tags items={ME.interests} /></Card>
      <Skills className="md:col-span-2" />
    </div>
  );
}
