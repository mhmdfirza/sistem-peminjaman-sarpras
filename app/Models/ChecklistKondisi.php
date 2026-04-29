<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChecklistKondisi extends Model
{
    use HasFactory;

    protected $table = 'checklist_kondisi';

    protected $fillable = [
        'peminjaman_id',
        'sarpras_id',
        'type',
        'item_name',
        'condition_status',
        'note',
        'created_by',
    ];

    public function peminjaman()
    {
        return $this->belongsTo(Peminjaman::class);
    }

    public function sarpras()
    {
        return $this->belongsTo(Sarpras::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
