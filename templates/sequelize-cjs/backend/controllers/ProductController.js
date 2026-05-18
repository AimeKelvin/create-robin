import Product from '../models/ProductModel.js';
const Category = require('../models/CategoryModel');

const getProducts = async (req, res, next) => { try { res.json(await Product.findAll({ include: [{ model: Category, as: 'category' }], order: [['id', 'DESC']] })); } catch (err) { next(err); } };
const createProduct = async (req, res, next) => { try { const { name, price, quantity, categoryId } = req.body; if (!name || price === '' || quantity === '') return res.status(400).json({ message: 'Name, price and quantity are required' }); res.status(201).json(await Product.create({ name, price, quantity, categoryId: categoryId || null })); } catch (err) { next(err); } };
const updateProduct = async (req, res, next) => { try { const product = await Product.findByPk(req.params.id); if (!product) return res.status(404).json({ message: 'Product not found' }); await product.update(req.body); res.json(product); } catch (err) { next(err); } };
const deleteProduct = async (req, res, next) => { try { const product = await Product.findByPk(req.params.id); if (!product) return res.status(404).json({ message: 'Product not found' }); await product.destroy(); res.json({ message: 'Product deleted' }); } catch (err) { next(err); } };

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
