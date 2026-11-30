"use client";

import { CopyIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          toast.success("Email copied to clipboard");
        } catch {
          toast.error("Could not copy. Please copy it manually.");
        }
      }}
    >
      <CopyIcon /> Copy email
    </Button>
  );
}
