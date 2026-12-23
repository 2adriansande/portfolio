import { Code, Layers, Database, Wrench } from "lucide-react";
import Card from "./Card";
import { Heading } from "./ui";
import { SKILLS } from "@/data/portfolio";

const icons = [Code, Layers, Database, Wrench];

export default function Skills({ className }) {
  return (
    <Card id="skills" className={className}>
      <Heading>Technical skills</Heading>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Object.entries(SKILLS).map(([group, list], i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={group}>
              <h3 className="mb-2 flex items-center gap-2 font-semibold"><Icon size={18} />{group}</h3>
              <ul className="space-y-2">
                {list.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-sm">
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-xs font-bold text-white">{s.slice(0, 2)}</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
