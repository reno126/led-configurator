export interface LedConfig {
  id: number;
  stripType: "rgb" | "warm" | "cold";
  length: number;
  powerSupply: "standard" | "premium";
  includeInstallation: boolean;
  pending?: boolean;
}

export interface PriceList {
  rgb: number;
  warm: number;
  cold: number;
}

export const fetchPriceList = (): Promise<PriceList> => {
  return new Promise<PriceList>((resolve) => {
    setTimeout(() => {
      resolve({ rgb: 45, warm: 35, cold: 25 });
    }, 2500);
  });
};

export const apiSaveConfig = async (
  config: Omit<LedConfig, "id">,
): Promise<LedConfig> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (config.length > 25) {
    throw new Error(
      "Dla linii LED powyżej 25m wymagany jest indywidualny projekt inżynieryjny z podziałem sekcji zasilania.",
    );
  }

  return { ...config, id: Date.now() };
};
