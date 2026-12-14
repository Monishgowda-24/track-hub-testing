const app = require('./app');
const env = require('./config/env');
const { connectDB, disconnectDB } = require('./config/db');
const { seedIfEmpty } = require('./utilities/seedData');
const { syncAllWorkshopSeatCounts } = require('./utilities/syncData');

let server;

async function startServer() {
  await connectDB();
  await seedIfEmpty();
  await syncAllWorkshopSeatCounts();

  server = app.listen(env.port, () => {
    console.log(`Track Hub API server running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

async function gracefulShutdown(signal) {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  } else {
    await disconnectDB();
    process.exit(0);
  }
}

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
