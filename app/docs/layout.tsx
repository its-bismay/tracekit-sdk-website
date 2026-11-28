import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DocsSidebar } from "@/components/docs/sidebar";
import { MobileDocsSidebar } from "@/components/docs/mobile-sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader mobileNavTrigger={<MobileDocsSidebar />} />
      <div className="mx-auto flex w-full max-w-6xl flex-1 px-4 sm:px-6">
        <DocsSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <SiteFooter />
    </div>
  );
}
