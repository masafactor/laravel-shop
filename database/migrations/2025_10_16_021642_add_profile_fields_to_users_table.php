<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone')->nullable()->after('email');
            $table->string('postal_code', 16)->nullable()->after('phone');
            $table->string('prefecture')->nullable()->after('postal_code');
            $table->string('address1')->nullable()->after('prefecture'); // 市区町村＋番地
            $table->string('address2')->nullable()->after('address1');   // 建物名等
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            //
        });
    }
};
