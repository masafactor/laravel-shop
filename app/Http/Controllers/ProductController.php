<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    // 一般: 商品一覧（トップ）
    public function index()
    {
        $products = Product::latest()->paginate(12);
        return Inertia::render('Products/Index', ['products' => $products]);
    }

    // 一般: 商品詳細
    public function show(Product $product)
    {
        return Inertia::render('Products/Show', ['product' => $product]);
    }

    // 管理: 一覧
    public function indexAdmin()
    {
        $products = Product::latest()->paginate(20);
        return Inertia::render('Admin/Products/Index', ['products' => $products]);
    }

    // 管理: 作成フォーム
    public function create()
    {
        return Inertia::render('Admin/Products/Form', ['mode' => 'create']);
    }

    // 管理: 登録
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|integer|min:0',
            'stock' => 'required|integer|min:0',
            'image_url' => 'nullable|url',
            'description' => 'nullable|string',
        ]);
        Product::create($data);
        return to_route('admin.products.index')->with('success', '作成しました');
    }

    // 管理: 編集フォーム
    public function edit(Product $product)
    {
        return Inertia::render('Admin/Products/Form', ['mode' => 'edit', 'product' => $product]);
    }

    // 管理: 更新
    public function update(Request $request, Product $product)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|integer|min:0',
            'stock' => 'required|integer|min:0',
            'image_url' => 'nullable|url',
            'description' => 'nullable|string',
        ]);
        $product->update($data);
        return back()->with('success', '更新しました');
    }

    // 管理: 削除
    public function destroy(Product $product)
    {
        $product->delete();
        return back()->with('success', '削除しました');
    }
}
