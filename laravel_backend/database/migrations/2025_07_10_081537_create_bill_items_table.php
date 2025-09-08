<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBillItemsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('bill_items', function (Blueprint $table) {
        $table->id();
        $table->foreignId('bill_id')->constrained('bills')->onDelete('cascade');
        $table->foreignId('product_id')->constrained('products');
        $table->integer('quantity');
        $table->decimal('price', 10, 2);
        $table->decimal('total', 12, 2);
        $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('bill_items');
    }
}
