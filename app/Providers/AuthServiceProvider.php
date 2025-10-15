<?php

namespace App\Providers;

use App\Models\Product;
use App\Policies\ProductPolicy;
use Illuminate\Support\ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    protected $policies = [
        Product::class => ProductPolicy::class,
        // 他のモデルもここに登録
    ];

    
    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        

    }
}
