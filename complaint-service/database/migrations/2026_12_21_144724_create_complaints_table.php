<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('complaints', function (Blueprint $table) {
            $table->id();

            // Identitas mahasiswa
            $table->unsignedBigInteger('student_id');

            // Informasi pengaduan
            $table->string('title');
            $table->string('category');
            $table->text('description');

            // Status pengaduan
            $table->enum('status', [
                'diajukan',
                'diproses',
                'selesai'
            ])->default('diajukan');

            $table->timestamps();

        });
    }

    public function down(): void
    {
        Schema::dropIfExists('complaints');
    }
};
