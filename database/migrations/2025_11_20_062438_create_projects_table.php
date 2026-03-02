<?php

use App\Enums\ProjectStatusEnum;
use App\Enums\ProjectTypeEnum;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('block_id');
            $table->unsignedBigInteger('developer_id');
            $table->unsignedBigInteger('community_id');
            $table->unsignedBigInteger('city_id');
            $table->dateTime('lunch_date')->nullable();
            $table->decimal('lunch_price', 20, 2)->nullable();
            $table->string('status')->default(ProjectStatusEnum::READY->value);
            $table->string('type')->default(ProjectTypeEnum::Apartment->value);
            $table->boolean('is_active')->default(true);
            $table->string('qr_code')->nullable();
            $table->string('brochure_url')->nullable();
            $table->decimal('down_payment', 20, 2)->nullable();
            $table->string('youtube_url')->nullable();
            $table->float('construction_payment_rate')->nullable();
            $table->float('handover_payment_rate')->nullable();
            $table->string('payment_plan_type')->nullable();
            $table->string('quarter')->nullable();
            $table->string('handover_date')->nullable();

            $table->timestamps();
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

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
