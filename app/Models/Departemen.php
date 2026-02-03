<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Departemen extends Model
{
    use HasFactory;

    protected $table = 'departemen';

    protected $fillable = [
        'nama_departemen',
        'deskripsi',
    ];

    public function lokasi()
    {
        return $this->hasMany(Lokasi::class);
    }
}
