import { useState, useEffect } from 'react'
import MapView from './components/MapView'
import EventForm from './components/EventForm'
import EventList from './components/EventList'

function App() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)

  const [selectedLocation, setSelectedLocation] = useState(null)

  const handleMapClick = (lat, lng) => {
    setSelectedLocation({ lat, lng })
  }

  const fetchEvents = async () => {
    const res = await fetch('http://localhost:3000/events')
    const data = await res.json()
    setEvents(data)
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Events App
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-6">
            <EventForm onEventCreated={fetchEvents} selectedLocation={selectedLocation} />
            <EventList events={events} onSelectEvent={setSelectedEvent} />
          </div>
          <MapView selectedEvent={selectedEvent} events={events} onMapClick={handleMapClick} />
        </div>
      </div>
    </div>
  )
}

export default App