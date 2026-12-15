# WorkSpot

WorkSpot is a React application that helps users find and filter work-friendly locations, such as cafés and coworking spaces, on an interactive ArcGIS map.

## Architecture

- React + Vite for the frontend
- ArcGIS Maps SDK for JavaScript for the map and `FeatureLayer`
- Firebase Authentication and Cloud Firestore
- `Home` manages filter state
- `FilterPanel` provides real-time map filters
- `MapView` updates the ArcGIS layer's `definitionExpression`

## Local setup

```bash
npm install
```

Create `.env` in the project root and add:

```env
VITE_ARCGIS_API_KEY=your_arcgis_api_key
VITE_WORKSPOTS_LAYER_URL=your_workspots_feature_layer_url
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

Start the development server:

```bash
npm run dev
```
