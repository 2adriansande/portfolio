import { Github, Linkedin, Globe } from "lucide-react";
import SmartLink from "./SmartLink";
import { SOCIALS } from "@/data/portfolio";

const icons = { github: Github, linkedin: Linkedin, website: Globe };

export default function Socials({ className = "hover:text-blue-300" }) {
  return (
    <div className="flex gap-3">
      {SOCIALS.map(({ label, icon, url }) => {
        const Icon = icons[icon];
        return <SmartLink key={label} href={url} label={label} className={`transition hover:scale-110 ${className}`}><Icon size={20} /></SmartLink>;
      })}
    </div>
  );
}
