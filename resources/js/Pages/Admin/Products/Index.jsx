import { Link, router } from '@inertiajs/react';

export default function AdminIndex({ products }) {
  const destroyIt = (id) => router.delete(`/admin/products/${id}`);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Products (Admin)</h1>
        <Link href="/admin/products/create" className="px-3 py-2 rounded bg-black text-white">新規作成</Link>
      </div>

      <table className="w-full text-sm border">
        <thead>
          <tr className="bg-gray-50">
            <th className="p-2 text-left">ID</th>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Price</th>
            <th className="p-2 text-left">Stock</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {products.data.map(p => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.id}</td>
              <td className="p-2">{p.name}</td>
              <td className="p-2">¥{Number(p.price).toLocaleString()}</td>
              <td className="p-2">{p.stock}</td>
              <td className="p-2 text-right space-x-2">
                <Link href={`/admin/products/${p.id}/edit`} className="underline">編集</Link>
                <button onClick={() => destroyIt(p.id)} className="underline">削除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 flex flex-wrap gap-2">
        {products.links?.map((l, i) => (
          <Link key={i}
            href={l.url || '#'}
            className={`px-3 py-1 rounded ${l.active ? 'bg-black text-white' : 'border'}`}
            dangerouslySetInnerHTML={{ __html: l.label }}
          />
        ))}
      </div>
    </div>
  );
}
