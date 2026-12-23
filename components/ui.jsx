import { ME } from "@/data/portfolio";

export const Heading = ({ children }) => <h2 className="mb-3 text-2xl font-semibold">{children}</h2>;

export const Tags = ({ items }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((t) => <span key={t} className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 text-xs">{t}</span>)}
  </div>
);

export const Avatar = () => ME.photo
  ? <img src={ME.photo} alt={ME.name} className="float h-24 w-24 rounded-2xl object-cover" />
  : <div role="img" aria-label="Profile photo placeholder" className="float flex h-24 w-24 items-center justify-center rounded-2xl bg-white text-3xl font-bold text-[#0B1F3A]">{ME.initials}</div>;
