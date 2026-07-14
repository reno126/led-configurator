import { apiFactory } from "@/infrastructure/apiFactory";
import type { LedSystemPayload, LedSystemResponse } from "@/services/apiTypes";
import { API_BASE_URL } from "@/config/api";
import { z } from "zod";

export interface ActionState {
  success: boolean;
  data?: LedSystemResponse;
  error?: string | null;
}

const saveLedSystem = apiFactory<LedSystemResponse, LedSystemPayload>(
  "POST",
  `${API_BASE_URL}/api/led/system`,
);

export const VALIDATION_ERRORS = {
  LED_TYPE_REQUIRED: "LED Type is required",
  TAPE_LENGTH_MIN: "Tape length must be at least 1",
  TAPE_LENGTH_MAX: "Tape length cannot exceed 30",
};

const configurationSchema = z.object({
  ledType: z.string().min(1, VALIDATION_ERRORS.LED_TYPE_REQUIRED),
  tabeLenght: z.coerce
    .number()
    .min(1, VALIDATION_ERRORS.TAPE_LENGTH_MIN)
    .max(30, VALIDATION_ERRORS.TAPE_LENGTH_MAX),
  controller: z.array(z.string()).optional().default([]),
});

export type FormValues = z.infer<typeof configurationSchema>;

export async function postLedConfiguration(
  _prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  const rawData = Object.fromEntries(formData);
  const dataToValidate = {
    ...rawData,
    controller: formData.getAll("controller"),
  };

  const parsed = configurationSchema.safeParse(dataToValidate);

  if (!parsed.success) {
    // TODO: field-level errors for better ux
    const errorMessage =
      parsed.error.issues.map((issue) => issue.message).join(", ") ||
      "Invalid configuration values";
    return {
      success: false,
      error: errorMessage,
    };
  }

  const payload: LedSystemPayload = parsed.data;
  const result = await saveLedSystem(payload);

  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true, data: result.data };
}
