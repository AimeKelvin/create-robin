import app from './app.js';
import db from './config/db.js';
import { initDb } from './models/initDb.js';
const PORT = process.env.PORT || __BACKEND_PORT__;
try {
  await db.query('SELECT 1');
  await initDb();
  console.log('MySQL connected and raw SQL tables are ready');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exit(1);
}
