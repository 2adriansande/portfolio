"use client";
import { useEffect, useRef, useState } from "react";

export default function Card({ className = "", id, children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: "0px 0px -60px 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} id={id} className={`card ${seen ? "show" : "hide"} ${className}`}>{children}</section>;
}