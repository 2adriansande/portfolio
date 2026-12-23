import ProjectGallery from "@/components/ProjectGallery";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (<><h1 className="my-6 text-4xl font-bold sm:text-5xl">Projects</h1><ProjectGallery /></>);
}
