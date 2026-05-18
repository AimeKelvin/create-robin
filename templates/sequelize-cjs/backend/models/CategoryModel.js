const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Category = db.define('Category', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
});

module.exports = Category;
