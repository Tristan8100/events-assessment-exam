import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function FlyToMarker({ selectedEvent }) {
  const map = useMap()
  useEffect(() => {
    if (selectedEvent && selectedEvent.lat && selectedEvent.lng) {
      map.flyTo([parseFloat(selectedEvent.lat), parseFloat(selectedEvent.lng)], 13)
    }
  }, [selectedEvent])
  return null
}

function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      onMapClick(lat, lng)
    },
  })
  return null
}

function MapView({ selectedEvent, events, onMapClick }) {
  const [clickedCoord, setClickedCoord] = useState(null)

  const handleMapClick = (lat, lng) => {
    setClickedCoord({ lat, lng })
    onMapClick(lat, lng)
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden h-[600px]">
      <MapContainer
        center={[14.5995, 120.9842]}
        zoom={6}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {events.filter(e => e.lat && e.lng).map((event) => (
          <Marker key={event.id} position={[parseFloat(event.lat), parseFloat(event.lng)]}>
            <Popup>
              <strong>{event.title}</strong>
              <p>{event.description}</p>
              <small>Lat: {event.lat}, Lng: {event.lng}</small>
            </Popup>
          </Marker>
        ))}
        {clickedCoord && (
          <Marker position={[clickedCoord.lat, clickedCoord.lng]}>
            <Popup>Selected location<br />Lat: {clickedCoord.lat.toFixed(6)}<br />Lng: {clickedCoord.lng.toFixed(6)}</Popup>
          </Marker>
        )}
        <ClickHandler onMapClick={handleMapClick} />
        <FlyToMarker selectedEvent={selectedEvent} />
      </MapContainer>
    </div>
  )
}

export default MapView