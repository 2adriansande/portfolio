"use client";
import { useEffect, useState } from "react";

export default function Toaster() {
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let timer;
    const show = (e) => { setMsg(e.detail); clearTimeout(timer); timer = setTimeout(() => setMsg(""), 3000); };
    window.addEventListener("toast", show);
    return () => { window.removeEventListener("toast", show); clearTimeout(timer); };
  }, []);
  return <div role="status" className={msg ? "fixed inset-x-4 bottom-4 z-20 mx-auto max-w-sm rounded-xl bg-[#0B1F3A] p-3 text-center text-sm text-white shadow-xl" : "sr-only"}>{msg}</div>;
}
