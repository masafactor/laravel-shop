<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Models\Product;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});



Route::get('/products', [ProductController::class, 'index'])->name('home');


Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', fn () => Inertia('Dashboard'))->name('dashboard');

    // プロフィール（Breeze標準）
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

  Route::post('/cart/add/{product}', [CartController::class, 'add'])->name('cart.add');

// routes/web.php（authグループ内）
Route::post('/cart/update/{product}', [CartController::class, 'updateQty'])
    ->name('cart.updateQty');

    // カート/チェックアウト
    Route::get('/cart', [CartController::class, 'show'])->name('cart.show');
    // Route::post('/cart/add/{product}', [CartController::class, 'add'])->name('cart.add');
    Route::post('/cart/remove/{product}', [CartController::class, 'remove'])->name('cart.remove');
    Route::post('/checkout', [CheckoutController::class, 'checkout'])->name('checkout');
});

// --- 管理（Gate: manage-products）---
Route::middleware('auth')->group(function () {
  Route::get('/admin/products', [ProductController::class, 'indexAdmin'])
    ->middleware('can:viewAny,'.Product::class)->name('admin.products.index');

  Route::get('/admin/products/create', [ProductController::class, 'create'])
    ->middleware('can:create,'.Product::class)->name('admin.products.create');

  Route::post('/admin/products', [ProductController::class, 'store'])
    ->middleware('can:create,'.Product::class)->name('admin.products.store');

  Route::get('/admin/products/{product}/edit', [ProductController::class, 'edit'])
    ->middleware('can:update,product')->name('admin.products.edit');

  Route::put('/admin/products/{product}', [ProductController::class, 'update'])
    ->middleware('can:update,product')->name('admin.products.update');

  Route::delete('/admin/products/{product}', [ProductController::class, 'destroy'])
    ->middleware('can:delete,product')->name('admin.products.destroy');
});



require __DIR__.'/auth.php';
