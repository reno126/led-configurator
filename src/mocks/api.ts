export interface FormValues {
  ledType?: string;
  tabeLenght?: number;
  controller?: string[];
}

export interface PriceList {
  items: string[];
}

export const apiSaveConfig = async (data: FormValues): Promise<FormValues> => {
  console.log("posting...", data);

  // 201
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // eslint-disable-next-line no-constant-condition
  if (false) {
    throw new Error("creation error... 400 Bad Request");
  }

  return data;
};
