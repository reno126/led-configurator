declare const process: {
  env: {
    VITE_API_BASE_URL?: string;
    [key: string]: string | undefined;
  };
};

export const API_BASE_URL =
  process.env.VITE_API_BASE_URL ||
  "https://express-js-demo-wheat.vercel.app";
