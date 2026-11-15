import type { ReactNode } from "react";

/* The locale layout owns the html and body elements so each locale can set
   its own lang and dir during static export. This pass-through keeps the root
   redirect page in the same tree without nesting a second html element. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
