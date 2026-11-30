/// <reference types="vite/client" />

declare module 'virtual:models-manifest' {
  export const garagePath: string | null;
  export const carFiles: string[];
  const manifest: {
    garagePath: string | null;
    carFiles: string[];
  };
  export default manifest;
}
