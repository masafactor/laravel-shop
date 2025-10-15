import { Link } from '@inertiajs/react';

export default function Index({ products }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.data.map(p => (
          <Link key={p.id} href={`/products/${p.id}`} className="border rounded-xl p-4 hover:shadow">
            {p.image_url && (
              <img src={p.image_url} alt={p.name} className="w-full h-40 object-cover rounded-md mb-3" />
            )}
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm opacity-70">¥{Number(p.price).toLocaleString()}</div>
            <div className="text-xs opacity-60">在庫: {p.stock}</div>
          </Link>
        ))}
      </div>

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
