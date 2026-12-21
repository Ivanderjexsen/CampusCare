<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class ComplaintController extends Controller
{
    // Menampilkan daftar pengaduan
    public function index(): JsonResponse
    {
        $complaints = Complaint::with('statusHistories')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar pengaduan berhasil diambil.',
            'data' => $complaints,
        ], 200);
    }

    // Membuat pengaduan baru
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_id' => ['required', 'integer'],
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string'],
        ]);

        $complaint = DB::transaction(function () use ($validated) {
            $complaint = Complaint::create([
                ...$validated,
                'status' => 'diajukan',
            ]);

            $complaint->statusHistories()->create([
                'old_status' => null,
                'new_status' => 'diajukan',
                'staff_id' => 0,
                'staff_name' => 'Sistem',
            ]);

            return $complaint;
        });

        return response()->json([
            'success' => true,
            'message' => 'Pengaduan berhasil dibuat.',
            'data' => $complaint->load('statusHistories'),
        ], 201);
    }

    // Menampilkan detail pengaduan
    public function show(string $id): JsonResponse
    {
        $complaint = Complaint::with('statusHistories')
            ->find($id);

        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Pengaduan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail pengaduan berhasil diambil.',
            'data' => $complaint,
        ], 200);
    }

    // Mengubah status pengaduan
    public function updateStatus(Request $request, string $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:diproses,selesai'],
            'staff_id' => ['required', 'integer'],
            'staff_name' => ['required', 'string', 'max:255'],
        ]);

        return DB::transaction(function () use ($validated, $id) {
            $complaint = Complaint::whereKey($id)
                ->lockForUpdate()
                ->first();

            if (!$complaint) {
                return response()->json([
                    'success' => false,
                    'message' => 'Pengaduan tidak ditemukan.',
                ], 404);
            }

            $allowedTransitions = [
                'diajukan' => 'diproses',
                'diproses' => 'selesai',
            ];

            $expectedStatus = $allowedTransitions[$complaint->status] ?? null;

            if ($expectedStatus !== $validated['status']) {
                return response()->json([
                    'success' => false,
                    'message' => 'Perubahan status tidak valid. Status harus mengikuti urutan diajukan → diproses → selesai.',
                    'current_status' => $complaint->status,
                    'requested_status' => $validated['status'],
                ], 422);
            }

            $oldStatus = $complaint->status;

            $complaint->update([
                'status' => $validated['status'],
            ]);

            $complaint->statusHistories()->create([
                'old_status' => $oldStatus,
                'new_status' => $validated['status'],
                'staff_id' => $validated['staff_id'],
                'staff_name' => $validated['staff_name'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Status pengaduan berhasil diperbarui.',
                'data' => $complaint->load('statusHistories'),
            ], 200);
        });
    }


}
