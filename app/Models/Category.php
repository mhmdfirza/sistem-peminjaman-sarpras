<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Category extends Model
{
    use HasFactory, SoftDeletes;
    use \App\Traits\LogActivity;

    protected $fillable = ['nama_kategori', 'deskripsi'];

    public function sarpras()
    {
        return $this->hasMany(Sarpras::class);
    }
}
