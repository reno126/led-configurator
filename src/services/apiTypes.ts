export interface LedConfig {
  ledTypes: LedType[];
}

export interface LedType {
  id: string;
  name: string;
}

export interface LedSystemPayload {
  ledType?: string;
  tabeLenght?: number;
  controller?: string[];
}

export interface LedSystemResponse extends LedSystemPayload {
  id: number;
}
