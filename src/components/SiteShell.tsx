import type { ReactNode } from "react";
import SideNav from "@/components/SideNav";

/** Wraps every page: sidebar on the left (top bar + drawer on phones), page content on the right. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:flex">
      <SideNav />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
