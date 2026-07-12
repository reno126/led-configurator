import { useActionState } from "react";
import { LedSubmitButton } from "@/app/led/LedSubmitButton";
import { postLedConfiguration } from "@/services/postLedConfiguration";

export interface FormOption {
  value: string;
  label: string;
}

export interface FormValues {
  ledType?: string;
  tabeLenght?: number;
  controller?: string[];
}

export interface FormProps {
  defaultValues?: FormValues;
  ledTypeOptions: FormOption[];
  controllerOptions: FormOption[];
}

export function LedForm({
  defaultValues,
  ledTypeOptions,
  controllerOptions,
}: FormProps) {
  const [state, formAction, isPending] = useActionState(
    postLedConfiguration,
    null,
  );

  return (
    <form action={formAction}>
      <div>
        <label htmlFor="ledType">LED Type:</label>
        <select
          id="ledType"
          name="ledType"
          defaultValue={defaultValues?.ledType}
          disabled={isPending}
          required
        >
          {ledTypeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tabeLenght">Tape Length:</label>
        <input
          type="number"
          id="tabeLenght"
          name="tabeLenght"
          defaultValue={defaultValues?.tabeLenght}
          disabled={isPending}
          required
        />
      </div>

      <div>
        <label>Controller Options:</label>
        {controllerOptions.map((opt) => (
          <div key={opt.value}>
            <label>
              <input
                type="checkbox"
                name="controller"
                value={opt.value}
                defaultChecked={defaultValues?.controller?.includes(opt.value)}
                disabled={isPending}
              />
              {opt.label}
            </label>
          </div>
        ))}
      </div>

      <LedSubmitButton pending={isPending} />

      {state?.success && <p>Sukces! Zapisano konfigurację.</p>}

      {state?.error && <p>Błąd: {state.error}</p>}
    </form>
  );
}
