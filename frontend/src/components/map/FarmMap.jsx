import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon paths (common Leaflet + bundler issue)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const FarmMap = ({ farms }) => {
  const withCoords = farms.filter((f) => f.location?.lat && f.location?.lng);

  if (!withCoords.length) {
    return (
      <div className="bg-white rounded-xl border border-dashed border-gray-200 p-8 text-center text-gray-400 text-sm">
        No farms with location coordinates yet.
      </div>
    );
  }

  const center = [withCoords[0].location.lat, withCoords[0].location.lng];

  return (
    <div className="rounded-xl overflow-hidden border border-gray-100 shadow-sm h-80">
      <MapContainer center={center} zoom={7} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {withCoords.map((farm) => (
          <Marker key={farm._id} position={[farm.location.lat, farm.location.lng]}>
            <Popup>
              <strong>{farm.farmName}</strong>
              <br />
              {farm.farmSize} acres · {farm.waterAvailability} water
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default FarmMap;