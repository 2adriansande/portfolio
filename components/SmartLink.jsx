"use client";
export default function SmartLink({ href, label, className, children }) {
  if (href) return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>{children}</a>;
  const warn = () => window.dispatchEvent(new CustomEvent("toast", { detail: `Add your ${label} link in data/portfolio.js.` }));
  return <button type="button" onClick={warn} aria-label={label} className={className}>{children}</button>;
}
