import type { FormValues } from "@/app/LedForm";
import { apiFactory } from "@/infrastructure/apiFactory";
import type { LedSystemPayload, LedSystemResponse } from "@/services/apiTypes";

export interface ActionState {
  success: boolean;
  data?: FormValues;
  error?: string | null;
}

const saveLedSystem = apiFactory<LedSystemResponse, LedSystemPayload>(
  "POST",
  "https://express-js-demo-wheat.vercel.app/api/led/system",
);

export async function postLedConfiguration(
  _prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  //toDo: refactor into parser / validator
  const ledType = formData.get("ledType") as string;
  const tabeLenghtVal = formData.get("tabeLenght");
  const tabeLenght = tabeLenghtVal ? Number(tabeLenghtVal) : undefined;
  const controller = formData.getAll("controller") as string[];

  const payload: FormValues = {
    ledType,
    tabeLenght,
    controller,
  };

  try {
    const data = await saveLedSystem(payload);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error?.message
          : "Unexpecter error during save Led system",
    };
  }
}
