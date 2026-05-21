function EventList({ events, onSelectEvent }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-indigo-700 mb-4">Events</h2>
      {events.length === 0 ? (
        <p className="text-gray-400 text-center">No events yet. Create one!</p>
      ) : (
        <div className="flex flex-col gap-3">
          {events.map((event) => (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-indigo-400 hover:shadow transition"
            >
              <h3 className="font-semibold text-gray-800">{event.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{event.description}</p>
              <div className="flex gap-4 mt-2 text-xs text-indigo-500">
                <span>Lat: {event.lat}</span>
                <span>Lng: {event.lng}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EventList