import type { ReactNode } from "react";

export function StepHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="display-section">{title}</h2>
      {children && <div className="measure mt-4">{children}</div>}
    </div>
  );
}
