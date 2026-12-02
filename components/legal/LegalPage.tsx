import type { ReactNode } from "react";

// Shared layout for legal pages (privacy policy, cookie policy) - matches the imprint page
export default function LegalPage({
  title,
  lastUpdated,
  intro,
  children,
}: {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f5f7f6] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          {title}
        </h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {lastUpdated}</p>

        <div className="space-y-10 text-gray-700 text-sm md:text-base leading-relaxed">
          <div className="text-gray-600 space-y-3">{intro}</div>
          {children}
        </div>
      </div>
    </main>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export const linkClass = "text-primary hover:underline";
