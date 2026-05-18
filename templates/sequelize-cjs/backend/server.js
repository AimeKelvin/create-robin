const app = require('./app');
const db = require('./config/db');
require('./models/UserModel');
require('./models/CategoryModel');
require('./models/ProductModel');
const PORT = process.env.PORT || __BACKEND_PORT__;
async function start() {
  try {
    await db.authenticate();
    await db.sync();
    console.log('MySQL connected and Sequelize models synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}
start();
