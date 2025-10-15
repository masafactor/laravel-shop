import { Head, Link, router, useForm } from '@inertiajs/react';

export default function Form({ product = null, mode = 'create' }) {
  const isEdit = mode === 'edit';

  const { data, setData, processing, errors, reset } = useForm({
    name: product?.name ?? '',
    price: product?.price ?? '',   // ← 空文字で初期化
    stock: product?.stock ?? '',
    image_url: product?.image_url ?? '',
    description: product?.description ?? '',
  });

  const submit = (e) => {
    e.preventDefault();

    // 数値はサーバー側でintegerバリデーションするのでそのまま送ってOK
    // 気になるならここで Number() に変換してもOK

    if (!isEdit) {
      router.post(route('admin.products.store'), data, {
        onSuccess: () => {
          reset();                       // 作成後にクリア
          router.visit(route('admin.products.index')); // 一覧へ戻す
        },
      });
    } else {
      router.put(route('admin.products.update', product.id), data, {
        onSuccess: () => router.visit(route('admin.products.index')),
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Head title={isEdit ? `商品編集: ${product?.name ?? ''}` : '商品作成'} />
      <h1 className="text-2xl font-bold mb-4">
        {isEdit ? '商品編集' : '商品作成'}
      </h1>

      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <div className="text-sm">商品名</div>
          <input
            className="w-full border rounded p-2"
            value={data.name}
            onChange={(e) => setData('name', e.target.value)}
          />
          {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
        </label>

        <label className="block">
          <div className="text-sm">価格</div>
          <input
            type="number"
            inputMode="numeric"
            className="w-full border rounded p-2"
            value={data.price}
            onChange={(e) => setData('price', e.target.value)}
          />
          {errors.price && <div className="text-red-500 text-sm">{errors.price}</div>}
        </label>

        <label className="block">
          <div className="text-sm">在庫</div>
          <input
            type="number"
            inputMode="numeric"
            className="w-full border rounded p-2"
            value={data.stock}
            onChange={(e) => setData('stock', e.target.value)}
          />
          {errors.stock && <div className="text-red-500 text-sm">{errors.stock}</div>}
        </label>

        <label className="block">
          <div className="text-sm">画像URL</div>
          <input
            className="w-full border rounded p-2"
            value={data.image_url}
            onChange={(e) => setData('image_url', e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image_url && <div className="text-red-500 text-sm">{errors.image_url}</div>}
        </label>

        <label className="block">
          <div className="text-sm">説明</div>
          <textarea
            rows="5"
            className="w-full border rounded p-2"
            value={data.description}
            onChange={(e) => setData('description', e.target.value)}
          />
          {errors.description && <div className="text-red-500 text-sm">{errors.description}</div>}
        </label>

        <div className="flex items-center gap-3">
          <button
            disabled={processing}
            className="px-4 py-2 rounded-2xl bg-black text-white disabled:opacity-50"
          >
            {isEdit ? '更新' : '作成'}
          </button>
          <Link
            href={route('admin.products.index')}
            className="text-sm underline"
            preserveScroll
          >
            キャンセル
          </Link>
        </div>
      </form>
    </div>
  );
}
