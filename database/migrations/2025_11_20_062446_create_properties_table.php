<?php

use App\Enums\PropertyStatusEnum;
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
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('block_id');
            $table->unsignedBigInteger('developer_id');
            $table->unsignedBigInteger('community_id');
            $table->unsignedBigInteger('city_id');
            $table->boolean('is_active')->default(true);
            $table->text('features')->nullable();
            $table->string('status')->default(PropertyStatusEnum::RESALE->value);
            $table->decimal('price', 20, 2)->default(0);
            $table->float('area')->default(0);
            $table->float('number_of_beds')->nullable()->default(0);
            $table
                ->foreign('block_id')
                ->references('id')
                ->on('blocks')
                ->onUpdate('cascade')
                ->onDelete('cascade');
            $table
                ->foreign('developer_id')
                ->references('id')
                ->on('blocks')
                ->onUpdate('restrict')
                ->onDelete('restrict');
            $table
                ->foreign('city_id')
                ->references('id')
                ->on('blocks')
                ->onUpdate('restrict')
                ->onDelete('restrict');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
