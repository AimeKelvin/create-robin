export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="p-4">Name</th><th>Category</th><th>Price</th><th>Qty</th><th className="text-right pr-4">Actions</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-slate-100">
                <td className="p-4 font-bold text-slate-900">{p.name}</td>
                <td>{p.category?.name || p.Category?.name || 'No category'}</td>
                <td>{Number(p.price).toLocaleString()}</td>
                <td>{p.quantity}</td>
                <td className="pr-4 text-right">
                  <button onClick={() => onEdit(p)} className="mr-2 font-bold text-slate-700">Edit</button>
                  <button onClick={() => onDelete(p.id)} className="font-bold text-red-600">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && <tr><td className="p-6 text-center text-slate-400" colSpan="5">No products found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
