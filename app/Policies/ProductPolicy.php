<?php

namespace App\Policies;

use App\Models\Product;
use App\Models\User;
use Illuminate\Auth\Access\Response;

use App\Enums\UserRole;

class ProductPolicy
{
    // 全員が一覧/詳細は見られる
    public function viewAny(?User $user): bool { return true; }
    public function view(?User $user, Product $product): bool { return true; }

    // 作成・更新は manager 以上
    public function create(User $user): bool {
        return in_array($user->role->value ?? $user->role, ['manager','admin'], true);
    }

    public function update(User $user, Product $product): bool {
        return in_array($user->role->value ?? $user->role, ['manager','admin'], true);
    }

    // 削除/復元/完全削除は admin のみ
    public function delete(User $user, Product $product): bool {
        return ($user->role->value ?? $user->role) === 'admin';
    }
    public function restore(User $user, Product $product): bool {
        return ($user->role->value ?? $user->role) === 'admin';
    }
    public function forceDelete(User $user, Product $product): bool {
        return ($user->role->value ?? $user->role) === 'admin';
    }
}

