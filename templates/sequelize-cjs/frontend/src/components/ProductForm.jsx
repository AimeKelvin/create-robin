export default function ProductForm({ form, setForm, categories, onSubmit, editingId, onCancel }) {
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <form onSubmit={onSubmit} className="card grid gap-4 p-5 md:grid-cols-5">
      <input className="input" name="name" placeholder="Product name" value={form.name} onChange={change} />
      <input className="input" name="price" type="number" placeholder="Price" value={form.price} onChange={change} />
      <input className="input" name="quantity" type="number" placeholder="Quantity" value={form.quantity} onChange={change} />
      <select className="input" name="categoryId" value={form.categoryId} onChange={change}>
        <option value="">Choose category</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <div className="flex gap-2">
        <button className="btn flex-1" type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={onCancel} className="btn-light">Cancel</button>}
      </div>
    </form>
  );
}
