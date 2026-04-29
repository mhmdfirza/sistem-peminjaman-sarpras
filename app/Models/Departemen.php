<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Departemen extends Model
{
    use HasFactory, SoftDeletes;
    use \App\Traits\LogActivity;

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
