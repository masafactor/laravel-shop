<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function show(Request $request)
    {
        $cart = Cart::firstOrCreate(['user_id'=>$request->user()->id]);
        $cart->load('items.product');
        return Inertia::render('Cart/Show', ['cart' => $cart]);
    }

    public function add(Request $request, Product $product)
    {
        $cart = Cart::firstOrCreate(['user_id'=>$request->user()->id]);
        $item = $cart->items()->firstOrCreate(['product_id'=>$product->id], ['quantity'=>0]);
        $item->increment('quantity', max(1, (int)$request->integer('quantity', 1)));
        return back()->with('success','カートに追加しました');
    }

    public function remove(Request $request, Product $product)
    {
        $cart = Cart::where('user_id',$request->user()->id)->firstOrFail();
        $cart->items()->where('product_id',$product->id)->delete();
        return back()->with('success','カートから削除しました');
    }

}
