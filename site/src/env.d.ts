/// <reference types="astro/client" />

declare module "*.geojson" {
  const value: {
    type: string;
    name?: string;
    license?: string;
    features: Array<{
      type: string;
      properties: Record<string, unknown>;
      geometry: { type: string; coordinates: any };
    }>;
  };
  export default value;
}
