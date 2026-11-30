import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { smcEnabled } from "../../lib/learning-path-visibility";

import { AuthenticatedNavigationProvider } from "../../components/authenticated-navigation-provider";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata("/trading-strategies");

export default function SeoLayout({ children }: { children: ReactNode }) {
  // Check visibility before the async navigation provider starts streaming.
  if (!smcEnabled()) notFound();
  return (
    <AuthenticatedNavigationProvider>
      {children}
    </AuthenticatedNavigationProvider>
  );
}
