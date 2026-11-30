"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { TechIcon } from "@/components/tech-icon";
import { site } from "@/lib/content";

type Project = (typeof site.projects)[number];

export function Projects() {
  const allTags = ["All", ...Array.from(new Set(site.projects.map((p) => p.category)))];
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  const shown = site.projects.filter((p) => tag === "All" || p.category === tag);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
        {allTags.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            aria-pressed={tag === t}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              tag === t ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <m.li
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className="spotlight group relative overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <button
                  onClick={() => setOpen(p)}
                  className="relative block w-full cursor-pointer overflow-hidden text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <div
                    aria-hidden="true"
                    className="h-24 transition-transform duration-500 group-hover:scale-105"
                    style={{ background: `radial-gradient(120% 140% at 20% 0%, hsl(${p.hue} 70% 55% / .45), transparent 62%), linear-gradient(135deg, var(--muted), var(--card))` }}
                  />
                  <div className="relative p-3.5">
                    <h3 className="flex items-center justify-between text-base font-semibold tracking-tight">
                      {p.title}
                      <ArrowUpRightIcon className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </h3>
                    <p className="mt-1 mb-3 text-sm leading-6 text-muted-foreground">
                      {p.blurb}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <Badge
                          key={t}
                          className="flex items-center gap-1.5 text-xs font-medium"
                        >
                          <TechIcon name={t} />
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </button>
                <div className="border-t border-border/70 px-3.5 py-2.5">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline"
                  >
                    View {p.title} project <ArrowUpRightIcon className="size-3.5" />
                  </a>
                </div>
              </div>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <Sheet open={!!open} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <SheetContent side="right" className="w-[90vw] overflow-y-auto p-6 sm:max-w-lg">
          {open && (
            <>
              <SheetHeader className="p-0 pr-10">
                <SheetTitle>{open.title}</SheetTitle>
                <SheetDescription>{open.blurb}</SheetDescription>
              </SheetHeader>
              <p className="text-base leading-7">{open.details}</p>
              <ul className="flex flex-col gap-2 text-sm leading-6">
                {open.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {open.tags.map((t) => (
                  <Badge
                    key={t}
                    className="flex items-center gap-1.5 text-xs font-medium"
                  >
                    <TechIcon name={t} />
                    {t}
                  </Badge>
                ))}
              </div>
              {open.href && (
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" className="w-fit">
                    <a href={open.href} target="_blank" rel="noopener noreferrer">
                      View project <ArrowUpRightIcon />
                    </a>
                  </Button>
                  {"telegramHref" in open && open.telegramHref && (
                    <Button asChild size="sm" variant="outline" className="w-fit">
                      <a
                        href={open.telegramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Telegram bot <ArrowUpRightIcon />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
