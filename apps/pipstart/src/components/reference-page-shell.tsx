import type { ReactNode } from "react";

import { CompactFooter, CompactHeader } from "./site-chrome";
import styles from "./reference-page-shell.module.css";

type ReferencePageShellProps = {
  children: ReactNode;
  section:
    | "About"
    | "Account"
    | "Authors"
    | "Contact"
    | "FAQ"
    | "Legal"
    | "Start Here"
    | "Trading Strategies";
  /** Wider reading column with justified paragraphs for the About, Contact, FAQ, author and legal
   * pages (text styles unchanged). */
  wide?: boolean;
};

export function ReferencePageShell({
  children,
  section,
  wide = false,
}: ReferencePageShellProps) {
  return (
    <div className={styles.page}>
      <CompactHeader
        brandClassName={styles.brand}
        className={styles.header}
        section={section}
      />

      <main
        id="main-content"
        className={wide ? `${styles.main} ${styles.mainWide}` : styles.main}
      >
        {children}
      </main>

      <CompactFooter className={styles.footer} />
    </div>
  );
}
