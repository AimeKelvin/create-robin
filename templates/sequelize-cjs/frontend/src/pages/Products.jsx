import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import api from '../api/axios';

const empty = { name: '', price: '', quantity: '', categoryId: '' };

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const load = async () => {
    const [p, c] = await Promise.all([api.get('/products'), api.get('/categories')]);
    setProducts(p.data); setCategories(c.data);
  };
  useEffect(() => { load().catch(() => toast.error('Failed to load data')); }, []);

  const filtered = useMemo(() => products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categoryFilter || String(p.categoryId) === String(categoryFilter);
    return matchesSearch && matchesCategory;
  }), [products, search, categoryFilter]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) await api.put(`/products/${editingId}`, form);
      else await api.post('/products', form);
      toast.success(editingId ? 'Product updated' : 'Product created');
      setForm(empty); setEditingId(null); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
  };
  const edit = (p) => { setEditingId(p.id); setForm({ name: p.name, price: p.price, quantity: p.quantity, categoryId: p.categoryId || '' }); };
  const remove = async (id) => { if (!confirm('Delete this product?')) return; await api.delete(`/products/${id}`); toast.success('Product deleted'); load(); };

  return (
    <Layout>
      <div className="mb-6"><h2 className="text-3xl font-black">Products</h2><p className="text-slate-500">Create, update, search, filter, and delete products.</p></div>
      <ProductForm form={form} setForm={setForm} categories={categories} onSubmit={submit} editingId={editingId} onCancel={() => { setEditingId(null); setForm(empty); }} />
      <div className="my-4 grid gap-3 md:grid-cols-2">
        <input className="input" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <ProductTable products={filtered} onEdit={edit} onDelete={remove} />
    </Layout>
  );
}
