<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ComplaintStatusHistory extends Model
{
    protected $fillable = [
        'complaint_id',
        'old_status',
        'new_status',
        'staff_id',
        'staff_name',
    ];

    public function complaint()
    {
        return $this->belongsTo(Complaint::class);
    }
}
