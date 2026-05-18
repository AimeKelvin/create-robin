import app from './app.js';
import db from './config/db.js';
import './models/UserModel.js';
import './models/CategoryModel.js';
import './models/ProductModel.js';

const PORT = process.env.PORT || __BACKEND_PORT__;

try {
  await db.authenticate();
  await db.sync();
  console.log('MySQL connected and Sequelize models synced');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exit(1);
}
