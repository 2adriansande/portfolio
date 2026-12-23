"use client";
import { useState } from "react";
import Card from "./Card";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/data/portfolio";

export default function ProjectGallery() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
            className={`btn ${filter === c ? "bg-[#0B1F3A] text-white" : "bg-[#EAF0F7]"}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.filter((p) => filter === "All" || p.category === filter).map((p) => (
          <Card key={filter + p.title} className="!p-2"><ProjectCard project={p} /></Card>
        ))}
      </div>
    </>
  );
}
