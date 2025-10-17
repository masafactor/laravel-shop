import { router, usePage } from '@inertiajs/react';

export default function Show({ product }) {
  const { auth } = usePage().props;

  
const add = () => {
  router.post(`/cart/add/${product.id}`, { quantity: 1 });
};
  return (
    <div className="max-w-3xl mx-auto p-6">
      {product.image_url && (
        <img src={product.image_url} className="w-full h-72 object-cover rounded-xl mb-4" />
      )}
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <div className="mt-2 text-xl">¥{Number(product.price).toLocaleString()}</div>
      <p className="mt-4 whitespace-pre-wrap opacity-80">{product.description}</p>

      {auth?.user ? (
        <button onClick={add} className="mt-6 px-4 py-2 rounded-2xl bg-black text-white">
          カートに入れる
        </button>
      ) : (
        <a href="/login" className="mt-6 inline-block underline">ログインして購入</a>
      )}
    </div>
  );
}
