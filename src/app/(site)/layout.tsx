import type { ReactNode } from "react";
import { Newsletter } from "@/components/footer/newsletter";

/** Every page except the reservation flow, which stays free of distractions. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Newsletter />
    </>
  );
}
