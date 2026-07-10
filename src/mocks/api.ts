export interface LedConfig {
  id: number;
  stripType: "rgb" | "warm" | "cold";
  length: number;
  powerSupply: "standard" | "premium";
  includeInstallation: boolean;
  pending?: boolean;
}

export interface PriceList {
  items: string[];
}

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
