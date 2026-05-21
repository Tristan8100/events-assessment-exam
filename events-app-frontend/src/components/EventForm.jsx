import { useEffect, useState } from 'react'

function EventForm({ onEventCreated, selectedLocation }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    lat: '',
    lng: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    if (selectedLocation) {
      setForm({ ...form, lat: selectedLocation.lat, lng: selectedLocation.lng })
    }
  }, [selectedLocation])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch('http://localhost:3000/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    setForm({ title: '', description: '', lat: '', lng: '' })
    onEventCreated()
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-indigo-700 mb-4">Create Event</h2>
      <div className="flex flex-col gap-3">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Event Title"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Event Description"
          rows={3}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            name="lat"
            value={form.lat}
            onChange={handleChange}
            placeholder="Latitude (DD)"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            name="lng"
            value={form.lng}
            onChange={handleChange}
            placeholder="Longitude (DD)"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white rounded-lg py-2 font-semibold hover:bg-indigo-700 transition"
        >
          Add Event
        </button>
      </div>
    </div>
  )
}

export default EventForm