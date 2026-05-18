const app = require('./app');
const db = require('./config/db');
const { initDb } = require('./models/initDb');
const PORT = process.env.PORT || __BACKEND_PORT__;
async function start() {
  try {
    await db.query('SELECT 1');
    await initDb();
    console.log('MySQL connected and raw SQL tables are ready');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}
start();
