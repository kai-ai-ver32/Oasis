"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/lib/garden-types";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Trash icon with a confirm step. Only render it for the admin account. */
export function DeleteButton({
  onDelete,
  label,
  className,
}: {
  onDelete: () => Promise<ActionResult>;
  /** what is being deleted, for screen readers */
  label: string;
  className?: string;
}) {
  const { t } = useLang();
  const [pending, startTransition] = useTransition();

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={pending}
          className={cn("size-8 shrink-0 text-muted-foreground hover:text-destructive", className)}
          aria-label={`${t(common.delete)}: ${label}`}
          title={t(common.delete)}
        >
          <Trash2 className="size-4" aria-hidden />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t(common.delete)}</AlertDialogTitle>
          <AlertDialogDescription>
            {label}
            <br />
            {t(common.deleteConfirm)}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t(common.cancel)}</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-white hover:bg-destructive/90"
            onClick={() =>
              startTransition(async () => {
                const result = await onDelete();
                if (result.ok) toast.success(t(common.deleted));
                else toast.error(result.error);
              })
            }
          >
            {t(common.delete)}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
