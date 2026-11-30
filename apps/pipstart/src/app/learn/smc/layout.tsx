import type { ReactNode } from "react";

import { PublicLearnerNavigationProvider } from "../../../components/public-learner-navigation-provider";

export default function SmcLayout({ children }: { children: ReactNode }) {
  return (
    <PublicLearnerNavigationProvider>
      {children}
    </PublicLearnerNavigationProvider>
  );
}
