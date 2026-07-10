import { useFormStatus } from "react-dom";

export function LedSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending
        ? "Weryfikacja parametrów zasilania..."
        : "Zapisz i zamów konfigurację"}
    </button>
  );
}
