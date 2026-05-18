import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import api from '../api/axios';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const load = () => api.get('/categories').then((res) => setCategories(res.data));
  useEffect(() => { load().catch(() => toast.error('Failed to load categories')); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) await api.put(`/categories/${editingId}`, { name });
      else await api.post('/categories', { name });
      toast.success(editingId ? 'Category updated' : 'Category created');
      setName(''); setEditingId(null); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
  };
  const remove = async (id) => { if (!confirm('Delete this category?')) return; await api.delete(`/categories/${id}`); toast.success('Deleted'); load(); };
  return (
    <Layout>
      <div className="mb-6"><h2 className="text-3xl font-black">Categories</h2><p className="text-slate-500">Manage product categories.</p></div>
      <form onSubmit={submit} className="card mb-4 flex gap-3 p-5">
        <input className="input" placeholder="Category name" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn">{editingId ? 'Update' : 'Create'}</button>
      </form>
      <div className="card divide-y divide-slate-100">
        {categories.map((c) => <div key={c.id} className="flex items-center justify-between p-4"><b>{c.name}</b><div><button onClick={() => { setName(c.name); setEditingId(c.id); }} className="mr-3 font-bold">Edit</button><button onClick={() => remove(c.id)} className="font-bold text-red-600">Delete</button></div></div>)}
      </div>
    </Layout>
  );
}
