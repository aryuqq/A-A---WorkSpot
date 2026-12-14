import esriConfig from "@arcgis/core/config";

export function initArcGIS() {
  esriConfig.apiKey = import.meta.env.VITE_ARCGIS_API_KEY;
}

export const WORKSPOTS_LAYER_URL = import.meta.env.VITE_WORKSPOTS_LAYER_URL;