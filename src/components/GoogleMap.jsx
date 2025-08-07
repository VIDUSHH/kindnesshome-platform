import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const MapContainer = ({ organizations, center, zoom = 10 }) => {
  const mapStyles = {
    height: "400px",
    width: "100%"
  };

  const defaultCenter = {
    lat: 40.7128,
    lng: -74.0060
  };

  return (
    <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={zoom}
        center={center || defaultCenter}
      >
        {organizations?.map((org) => (
          <Marker
            key={org.id}
            position={{
              lat: parseFloat(org.latitude || 40.7128),
              lng: parseFloat(org.longitude || -74.0060)
            }}
            title={org.name}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapContainer;
