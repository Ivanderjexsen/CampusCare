<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ComplaintController;

// Menampilkan seluruh pengaduan
Route::get('/complaints', [ComplaintController::class, 'index']);

// Membuat pengaduan baru
Route::post('/complaints', [ComplaintController::class, 'store']);

// Menampilkan detail pengaduan berdasarkan ID
Route::get('/complaints/{id}', [ComplaintController::class, 'show']);

// Mengubah status pengaduan
Route::patch('/complaints/{id}/status', [ComplaintController::class, 'updateStatus']);

// Health check Complaint Service
Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'service' => 'complaint-service',
        'status' => 'healthy',
    ]);
});