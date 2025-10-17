import { router, Link , usePage} from '@inertiajs/react';

export default function Show({ cart }) {
   const { flash } = usePage().props; 
  const items = cart?.items ?? [];
  const total = items.reduce((s,i)=> s + i.product.price * i.quantity, 0);

  const remove = (pid) => router.post(route('cart.remove', pid));
  const update = (pid, qty) => router.post(route('cart.updateQty', pid), { quantity: qty });

  return (
    <div className="max-w-3xl mx-auto p-6">

      {/* フラッシュ */}
      {flash?.success && (
        <div className="mb-4 rounded bg-green-100 text-green-800 px-3 py-2">
          {flash.success}
        </div>
      )}
      {flash?.error && (
        <div className="mb-4 rounded bg-red-100 text-red-800 px-3 py-2">
          {flash.error}
        </div>
      )}
      <h1 className="text-2xl font-bold mb-4">カート</h1>

      {items.length === 0 ? (
        <p>カートは空です。<Link href={route('home')} className="underline">商品一覧へ</Link></p>
      ) : (
        <>
          <ul className="space-y-3">
            {items.map(it => (
              <li key={it.id} className="flex items-center justify-between border rounded-xl p-3">
                <div className="flex items-center gap-3">
                  {it.product.image_url && (
                    <img src={it.product.image_url} className="w-16 h-16 object-cover rounded" />
                  )}
                  <div>
                    <div className="font-semibold">{it.product.name}</div>
                    <div className="text-sm opacity-70">
                      ¥{Number(it.product.price).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* 数量更新（任意機能） */}
                  <input
                    type="number"
                    min="1"
                    className="w-20 border rounded px-2 py-1"
                    value={it.quantity}
                    onChange={(e)=> update(it.product_id, Number(e.target.value))}
                  />
                  <button onClick={()=>remove(it.product_id)} className="text-sm underline">
                    削除
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-right text-xl font-bold">合計: ¥{Number(total).toLocaleString()}</div>
          <button
            onClick={()=>router.post(route('checkout'))}
            className="mt-4 px-4 py-2 rounded-2xl bg-black text-white"
          >
            注文する
          </button>
        </>
      )}
    </div>
  );
}
