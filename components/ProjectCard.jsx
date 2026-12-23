import { ArrowUpRight, Github } from "lucide-react";
import SmartLink from "./SmartLink";
import { Tags } from "./ui";

export default function ProjectCard({ project: p }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#F8FAFC]">
      <div className="flex h-36 items-end justify-center overflow-hidden bg-[#0B1F3A]">
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} className="h-full w-full object-cover transition group-hover:scale-105" /> : (
          <div aria-hidden="true" className="h-28 w-4/5 rounded-t-xl bg-white p-3 transition group-hover:-translate-y-1">
            <div className="h-2 w-1/3 rounded bg-[#0B1F3A]" />
            <div className="mt-3 h-16 w-2/3 rounded bg-[#EAF0F7]" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div><h3 className="text-lg font-semibold">{p.title}</h3><p className="text-sm opacity-75">{p.category}. {p.text}</p></div>
        <Tags items={p.tech} />
        <div className="mt-auto flex flex-wrap gap-2">
          <SmartLink href={p.demo} label="live demo" className="btn bg-[#0B1F3A] text-white">View project <ArrowUpRight size={15} /></SmartLink>
          <SmartLink href={p.repo} label="GitHub repository" className="btn border border-current"><Github size={15} />GitHub</SmartLink>
        </div>
      </div>
    </article>
  );
}
