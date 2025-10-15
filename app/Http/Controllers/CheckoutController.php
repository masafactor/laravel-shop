<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function checkout(Request $request)
    {
        $user = $request->user();
        $cart = Cart::with('items.product')->where('user_id',$user->id)->firstOrFail();

        // 在庫チェック
        foreach($cart->items as $it){
            if($it->quantity > $it->product->stock){
                return back()->withErrors(['cart'=>'在庫不足: '.$it->product->name]);
            }
        }

        // 合計計算
        $total = $cart->items->reduce(fn($c,$it)=>$c + $it->product->price*$it->quantity, 0);

        DB::transaction(function() use ($cart,$user,$total){
            $order = Order::create([
                'user_id'=>$user->id,
                'total_amount'=>$total,
                'status'=>'paid', // 実運用では決済後に更新
            ]);

            foreach($cart->items as $it){
                $p = $it->product;
                OrderItem::create([
                    'order_id'=>$order->id,
                    'product_id'=>$p->id,
                    'name'=>$p->name,
                    'price'=>$p->price,
                    'quantity'=>$it->quantity,
                ]);
                // 在庫減
                $p->decrement('stock', $it->quantity);
            }

            // カート空に
            $cart->items()->delete();
        });

        return to_route('home')->with('success','注文が完了しました');
    }
}

