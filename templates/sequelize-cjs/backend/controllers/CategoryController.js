const Category = require('../models/CategoryModel');

const getCategories = async (req, res, next) => { try { res.json(await Category.findAll({ order: [['id', 'DESC']] })); } catch (err) { next(err); } };
const createCategory = async (req, res, next) => { try { if (!req.body.name) return res.status(400).json({ message: 'Category name is required' }); res.status(201).json(await Category.create({ name: req.body.name })); } catch (err) { next(err); } };
const updateCategory = async (req, res, next) => { try { const category = await Category.findByPk(req.params.id); if (!category) return res.status(404).json({ message: 'Category not found' }); await category.update({ name: req.body.name || category.name }); res.json(category); } catch (err) { next(err); } };
const deleteCategory = async (req, res, next) => { try { const category = await Category.findByPk(req.params.id); if (!category) return res.status(404).json({ message: 'Category not found' }); await category.destroy(); res.json({ message: 'Category deleted' }); } catch (err) { next(err); } };

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
