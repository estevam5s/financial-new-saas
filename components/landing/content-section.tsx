"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ContentSectionProps {
  title: string;
  children: React.ReactNode;
  alternate?: boolean;
}

export function ContentSection({ title, children, alternate }: ContentSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${isVisible ? "revealed" : ""} rounded-2xl p-6 md:p-8 ${alternate ? "bg-[#f8fafc] border border-[#e2e8f0]" : "bg-white border border-[#e2e8f0]"}`}>
      <h2 className="text-xl font-bold text-[#0a2d4d] mb-3">{title}</h2>
      <div className="text-[#475569] leading-relaxed space-y-3">{children}</div>
    </div>
  );
}
