import type { ReactNode } from "react";

/** Opening of the pages that start on ivory: the title on the left, a short text on the right. */
export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="shell grid gap-x-8 gap-y-6 pt-32 pb-12 md:grid-cols-12 md:items-end md:pt-40 md:pb-16 lg:pt-48">
      <h1 className="display-page md:col-span-7">{title}</h1>
      <div className="lede max-w-[42ch] md:col-span-5 lg:col-span-4 lg:col-start-9">{children}</div>
    </header>
  );
}
