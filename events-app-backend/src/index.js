const fastify = require('fastify')({ logger: true })
const cors = require('@fastify/cors')
require('dotenv').config()

const eventRoutes = require('./routes/events')

const start = async () => {
  await fastify.register(cors, {
    origin: '*'
  })

  await fastify.register(eventRoutes)

  try {
    await fastify.listen({ port: process.env.PORT || 3000, host: '0.0.0.0' })
    console.log(`Server running on port ${process.env.PORT || 3000}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()