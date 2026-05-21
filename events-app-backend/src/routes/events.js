const pool = require('../plugins/db')

async function eventRoutes(fastify, options) {
  // Get all events
  fastify.get('/events', async (request, reply) => {
    try {
      const result = await pool.query('SELECT * FROM events_entries ORDER BY created_at DESC')
      return reply.send(result.rows)
    } catch (err) {
      return reply.status(500).send({ error: err.message })
    }
  })

  fastify.get('/events/:id', async (request, reply) => {
    try {
      const result = await pool.query('SELECT * FROM events_entries WHERE id = $1 ORDER BY created_at DESC', [request.params.id])
      return reply.send(result.rows)
    } catch (err) {
      return reply.status(500).send({ error: err.message })
    }
  })

  // Create event
  fastify.post('/events', async (request, reply) => {
    const { title, description, lat, lng } = request.body

    if (!title || !description || !lat || !lng) {
      return reply.status(400).send({ error: 'Missing required fields' }) //errors on the frontend if no validation
    }

    try {
      const result = await pool.query(
        `INSERT INTO events_entries (title, description, lat, lng, created_at, updated_at)
         VALUES ($1, $2, $3, $4, NOW(), NOW()) RETURNING *`,
        [title, description, parseFloat(lat), parseFloat(lng)]
      )
      return reply.status(201).send(result.rows[0])
    } catch (err) {
      return reply.status(500).send({ error: err.message })
    }
  })
}

module.exports = eventRoutes