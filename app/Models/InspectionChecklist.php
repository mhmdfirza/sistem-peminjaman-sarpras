<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InspectionChecklist extends Model
{
    // Note: Assuming inspection_checklist table doesn't have timestamps based on migration
    // Migration: $table->id(); ... no $table->timestamps();
    public $timestamps = false;

    protected $table = 'inspection_checklist';

    protected $fillable = [
        'sarpras_id',
        'item',
        'baseline_photo',
        'kondisi_baseline',
    ];

    public function sarpras()
    {
        return $this->belongsTo(Sarpras::class);
    }
}
