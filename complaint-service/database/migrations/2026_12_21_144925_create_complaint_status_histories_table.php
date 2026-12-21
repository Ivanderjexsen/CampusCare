<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('complaint_status_histories', function (Blueprint $table) {
            $table->id();

            // Pengaduan yang mengalami perubahan status
            $table->foreignId('complaint_id')
                ->constrained('complaints')
                ->cascadeOnDelete();

            // Status sebelum dan sesudah perubahan
            $table->string('old_status')->nullable();
            $table->string('new_status');

            // Identitas staf yang melakukan perubahan
            $table->unsignedBigInteger('staff_id');
            $table->string('staff_name');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('complaint_status_histories');
    }
};
