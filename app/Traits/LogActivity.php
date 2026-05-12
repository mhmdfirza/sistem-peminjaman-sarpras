<?php

namespace App\Traits;

use App\Models\ActivityLog;
use Illuminate\Support\Facades\Auth;

trait LogActivity
{
    /**
     * Boot the trait.
     */
    public static function bootLogActivity()
    {
        static::created(function ($model) {
            static::logToDb($model, 'create', 'Menambahkan data baru');
        });

        static::updated(function ($model) {
            static::logToDb($model, 'update', 'Memperbarui data');
        });

        static::deleted(function ($model) {
            static::logToDb($model, 'delete', 'Menghapus data');
        });

        static::restored(function ($model) {
            static::logToDb($model, 'restore', 'Mengembalikan data');
        });

        static::forceDeleted(function ($model) {
            static::logToDb($model, 'forceDelete', 'Menghapus data permanen');
        });
    }

    /**
     * Get the log entry for deletion
     */
    public function deletionLog()
    {
        return $this->morphOne(ActivityLog::class, 'subject')
            ->where('aksi', 'delete')
            ->orderBy('timestamp', 'desc');
    }

    /**
     * Save log to database.
     */
    protected static function logToDb($model, $action, $description)
    {
        if (!Auth::check()) {
            return;
        }

        $properties = [];

        if ($action === 'update') {
            $properties = [
                'old' => $model->getOriginal(),
                'attributes' => $model->getAttributes(),
            ];
        } elseif ($action === 'create') {
            $properties = [
                'attributes' => $model->getAttributes(),
            ];
        } elseif ($action === 'delete') {
            $properties = [
                'old' => $model->getAttributes(),
            ];
        }

        ActivityLog::create([
            'user_id' => Auth::id(),
            'aksi' => $action,
            'deskripsi' => $description . ': ' . class_basename($model),
            'subject_type' => get_class($model),
            'subject_id' => $model->id,
            'properties' => $properties,
            'timestamp' => now(),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }
}
