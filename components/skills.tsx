"use client";

import {
  BrainCircuitIcon,
  CodeIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TechIcon } from "@/components/tech-icon";
import { site } from "@/lib/content";

const icons: Record<string, React.ReactNode> = {
  "Programming languages": <CodeIcon className="size-3.5" />,
  "Web & mobile": <SmartphoneIcon className="size-3.5" />,
  "Backend & data": <BrainCircuitIcon className="size-3.5" />,
  Tools: <WrenchIcon className="size-3.5" />,
  "Spoken languages": <CodeIcon className="size-3.5" />,
};

export function Skills() {
  const groups = Object.entries(site.skills);
  return (
    <Tabs defaultValue={groups[0][0]} className="w-full min-w-0">
      <TabsList className="scrollbar-hidden min-w-0 max-w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {groups.map(([name]) => (
          <TabsTrigger
            key={name}
            value={name}
            className="shrink-0 snap-start whitespace-nowrap px-2.5 text-xs sm:px-3 sm:text-sm"
          >
            {icons[name]} {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {groups.map(([name, items]) => (
        <TabsContent key={name} value={name}>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {items.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-2 rounded-md bg-muted px-3 py-2.5 text-sm font-medium leading-5 transition-colors hover:bg-accent"
              >
                <TechIcon name={skill} />
                {skill}
              </li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}
