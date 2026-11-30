"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { BriefcaseIcon, CopyIcon, FolderIcon, ExternalLinkIcon, HomeIcon, MailIcon, SparklesIcon } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { site } from "@/lib/content";

export default function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter();
  const run = (fn: () => void) => {
    onOpenChange(false);
    setTimeout(fn, 80);
  };
  const go = (id: string) => run(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  const github = site.follow.find((f) => f.label === "GitHub");

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => run(() => window.scrollTo({ top: 0, behavior: "smooth" }))}>
            <HomeIcon /> Home
          </CommandItem>
          <CommandItem onSelect={() => go("skills")}>
            <SparklesIcon /> Skills
          </CommandItem>
          <CommandItem onSelect={() => go("projects")}>
            <FolderIcon /> Projects
          </CommandItem>
          <CommandItem onSelect={() => go("contact")}>
            <BriefcaseIcon /> Contact
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() =>
              run(async () => {
                try {
                  await navigator.clipboard.writeText(site.contact.email);
                  toast.success("Email copied to clipboard");
                } catch {
                  toast.error("Could not copy the email");
                }
              })
            }
          >
            <CopyIcon /> Copy email
          </CommandItem>
          <CommandItem onSelect={() => run(() => (window.location.href = `mailto:${site.contact.email}`))}>
            <MailIcon /> Send an email
          </CommandItem>
          {github && (
            <CommandItem onSelect={() => run(() => window.open(github.href, "_blank", "noopener,noreferrer"))}>
              <ExternalLinkIcon /> Open GitHub
            </CommandItem>
          )}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
