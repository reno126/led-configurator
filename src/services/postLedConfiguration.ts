import { apiSaveConfig, type FormValues } from "@/mocks/api";

export interface ActionState {
  success: boolean;
  data?: FormValues;
  error?: string | null;
}

export async function postLedConfiguration(
  prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  const rawData = Object.fromEntries(formData.entries());

  //todo validation

  try {
    const data = await apiSaveConfig(rawData);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error?.message
          : "Wystąpił nieoczekiwany błąd w konfiguracji",
    };
  }
}
