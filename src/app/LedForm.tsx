import React from "react";
import { LedSubmitButton } from "./LedSubmitButton";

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
  onSubmit?: (data: FormValues) => void;
}

export function LedForm({
  defaultValues,
  ledTypeOptions,
  controllerOptions,
  onSubmit,
}: FormProps) {
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const ledType = formData.get("ledType") as string;
    const tabeLenghtVal = formData.get("tabeLenght");
    const tabeLenght = tabeLenghtVal ? Number(tabeLenghtVal) : undefined;
    const controller = formData.getAll("controller") as string[];

    onSubmit?.({
      ledType,
      tabeLenght,
      controller,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="ledType">LED Type:</label>
        <select
          id="ledType"
          name="ledType"
          defaultValue={defaultValues?.ledType}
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
              />
              {opt.label}
            </label>
          </div>
        ))}
      </div>

      <LedSubmitButton />
    </form>
  );
}
