import { useEffect, useRef } from "react";
import Map from "@arcgis/core/Map";
import ArcGISMapView from "@arcgis/core/views/MapView";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import Search from "@arcgis/core/widgets/Search";
import Locate from "@arcgis/core/widgets/Locate";
import BasemapToggle from "@arcgis/core/widgets/BasemapToggle";
import { initArcGIS, WORKSPOTS_LAYER_URL } from "../services/arcgis";

export default function MapView() {
  const mapDiv = useRef(null);

  useEffect(() => {
    if (!mapDiv.current) return;

    initArcGIS();

    const workspotsLayer = new FeatureLayer({
      url: WORKSPOTS_LAYER_URL,
      outFields: ["*"],
      popupTemplate: {
        title: "{name}",
        content: `
          <b>Categorie:</b> {category}<br/>
          <b>Adresa:</b> {address}<br/>
          <b>Wi-Fi:</b> {wifiQuality}/5 | <b>Zgomot:</b> {noiseLevel}<br/>
          <b>Acces:</b> {accessType} | <b>Program:</b> {openingHours}
        `,
      },
    });

    const map = new Map({
      basemap: "streets-vector",
      layers: [workspotsLayer],
    });

    const view = new ArcGISMapView({
      container: mapDiv.current,
      map,
      center: [26.1025, 44.4268], // Bucuresti
      zoom: 12,
    });

    // Widget-uri de navigare interactiva
    const searchWidget = new Search({ view });
    const locateWidget = new Locate({ view });
    const basemapToggle = new BasemapToggle({
      view,
      nextBasemap: "hybrid",
    });

    view.ui.add(searchWidget, "top-right");
    view.ui.add(locateWidget, "top-left");
    view.ui.add(basemapToggle, "bottom-right");

    return () => {
      view.destroy();
    };
  }, []);

  return <div ref={mapDiv} className="map-container" />;
}