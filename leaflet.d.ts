// Déclarations pour Leaflet
declare namespace L {
  class Map {
    constructor(id: string, options?: any);
    setView(center: [number, number], zoom: number): Map;
  }
  
  function map(id: string, options?: any): Map;
  function tileLayer(url: string, options?: any): any;
  function geoJSON(geojson: any, options?: any): any;
  function circleMarker(latlng: [number, number], options?: any): any;
}