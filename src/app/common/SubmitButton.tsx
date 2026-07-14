import { Button } from "@/ui/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useFormStatus } from "react-dom";

interface SubmitButtonProps extends ComponentPropsWithoutRef<typeof Button> {
  pendingText?: ReactNode;
  defaultText?: ReactNode;
}

export function SubmitButton({
  pendingText = "Verifying...",
  defaultText = "Save configuration",
  children,
  ...props
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button {...props} type="submit" disabled={pending}>
      {pending ? pendingText : (children ?? defaultText)}
    </Button>
  );
}
