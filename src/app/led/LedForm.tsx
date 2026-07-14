import { useActionState } from "react";
import {
  postLedConfiguration,
  type FormValues,
} from "@/services/postLedConfiguration";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import { Checkbox } from "@/ui/checkbox";
import { Input } from "@/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/ui/field";
import { SubmitButton } from "../common/SubmitButton";

export interface FormOption {
  value: string;
  label: string;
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
    <form action={formAction} className="space-y-6" data-testid="led-form">
      <Field data-testid="led-select">
        <FieldLabel htmlFor="ledType">LED Type:</FieldLabel>
        <Select
          name="ledType"
          defaultValue={defaultValues?.ledType}
          disabled={isPending}
          
        >
          <SelectTrigger id="ledType">
            <SelectValue placeholder="Select LED type..." />
          </SelectTrigger>
          <SelectContent>
            {ledTypeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field data-testid="led-lenght">
        <FieldLabel htmlFor="tabeLenght">Tape Length:</FieldLabel>
        <Input
          type="number"
          id="tabeLenght"
          name="tabeLenght"
          defaultValue={defaultValues?.tabeLenght}
          disabled={isPending}
        />
      </Field>

      <FieldSet>
        <FieldLegend variant="label" className="text-left">
          Extra options:
        </FieldLegend>
        <FieldGroup data-slot="checkbox-group">
          {controllerOptions.map((opt) => (
            <Field key={opt.value} orientation="horizontal">
              <Checkbox
                id={`controller-${opt.value}`}
                name="controller"
                value={opt.value}
                defaultChecked={defaultValues?.controller?.includes(opt.value)}
                disabled={isPending}
                data-testid={`checkbox-${opt.value}`}
              />
              <FieldLabel htmlFor={`controller-${opt.value}`}>
                {opt.label}
              </FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      </FieldSet>

      <SubmitButton />

      {state?.success && (
        <p role="status" className="text-emerald-600 text-center">
          Success! Configuration saved.
        </p>
      )}

      {state?.error && (
        <p role="alert" className="text-destructive text-center">
          Error: {state.error}
        </p>
      )}
    </form>
  );
}
