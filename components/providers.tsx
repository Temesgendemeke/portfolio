"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion, domAnimation } from "motion/react";
import { Toaster } from "@/components/ui/sonner";

/** Theme defaults to the visitor's OS setting ("system"); LazyMotion keeps animation code small. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
      <Toaster position="bottom-center" />
    </ThemeProvider>
  );
}
