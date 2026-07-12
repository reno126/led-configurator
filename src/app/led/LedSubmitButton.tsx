import { Button } from "@/ui/button";

interface LedSubmitButtonProps {
  pending?: boolean;
}

export function LedSubmitButton({ pending }: LedSubmitButtonProps) {
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Verifying..." : "Save configuration"}
    </Button>
  );
}
