"use client";
import { Mail } from "lucide-react";
import Card from "./Card";
import { Heading } from "./ui";
import { ME } from "@/data/portfolio";

export default function Contact() {
  const toast = (detail) => window.dispatchEvent(new CustomEvent("toast", { detail }));
  const copy = () => navigator.clipboard.writeText(ME.email).then(() => toast("Email address copied"), () => toast(ME.email));
  return (
    <Card id="contact" className="flex flex-col items-center justify-center text-center">
      <Heading>Let’s work together</Heading>
      <p className="mb-4 text-sm opacity-75">Have an idea or a role in mind? I’d like to hear about it.</p>
      <a href={`mailto:${ME.email}`} className="btn bg-[#0B1F3A] text-white"><Mail size={18} />Contact me</a>
      <p className="mt-4 break-words text-xs opacity-70">{ME.email}</p>
      <button type="button" onClick={copy} className="mt-1 text-sm underline">Copy email</button>
    </Card>
  );
}