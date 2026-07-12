interface LedSubmitButtonProps {
  pending?: boolean;
}

export function LedSubmitButton({ pending }: LedSubmitButtonProps) {
  return (
    <button type="submit" disabled={pending}>
      {pending
        ? "Weryfikacja parametrów zasilania..."
        : "Zapisz i zamów konfigurację"}
    </button>
  );
}
