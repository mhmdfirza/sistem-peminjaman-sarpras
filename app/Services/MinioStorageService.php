<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/*
|--------------------------------------------------------------------------
| MinIO / S3 Storage Service
|--------------------------------------------------------------------------
| Centralized service for handling all file uploads and retrievals to/from 
| an S3-compatible object storage (MinIO). This abstracts the storage layer 
| and ensures standard directory structuring for various modules like 
| Sarpras images, return inspections, and complaints.
*/
class MinioStorageService
{
    /**
     * The disk to use for storage
     */
    protected string $disk = 'minio';

    /**
     * Upload sarpras image to category-based folder
     *
     * @param UploadedFile $file
     * @param string|null $categoryName
     * @return string The storage path
     */
    public function uploadSarprasImage(UploadedFile $file, ?string $categoryName = null): string
    {
        // Determine folder based on category
        $folder = $this->getCategoryFolder($categoryName);

        return $this->storeFile($file, $folder);
    }

    /**
     * Upload before photo (when borrowing)
     *
     * @param UploadedFile $file
     * @return string The storage path
     */
    public function uploadBeforeImage(UploadedFile $file): string
    {
        return $this->storeFile($file, 'before_foto');
    }

    /**
     * Upload after photo (when returning)
     *
     * @param UploadedFile $file
     * @return string The storage path
     */
    public function uploadAfterImage(UploadedFile $file): string
    {
        return $this->storeFile($file, 'after_foto');
    }

    /**
     * Upload documentation for return with structured path
     * Requirement: Tahun / ID Barang / ID Pengajuan
     *
     * @param UploadedFile $file
     * @param int $barangId
     * @param int $pengajuanId
     * @return string The storage path
     */
    public function uploadReturnDocumentation(UploadedFile $file, int $barangId, int $pengajuanId): string
    {
        $year = now()->year;
        $folder = "returns/{$year}/{$barangId}/{$pengajuanId}";

        return $this->storeFile($file, $folder);
    }

    /**
     * Upload complaint photo
     *
     * @param UploadedFile $file
     * @return string The storage path
     */
    public function uploadPengaduanImage(UploadedFile $file): string
    {
        return $this->storeFile($file, 'pengaduan_foto');
    }

    /**
     * Delete image from MinIO
     *
     * @param string|null $path
     * @return bool
     */
    public function deleteImage(?string $path): bool
    {
        if (!$path) {
            return false;
        }

        return Storage::disk($this->disk)->delete($path);
    }

    /**
     * Get public URL for image
     *
     * @param string|null $path
     * @return string|null
     */
    public function getImageUrl(?string $path): ?string
    {
        if (!$path) {
            return null;
        }

        return Storage::disk($this->disk)->url($path);
    }

    /**
     * Check if file exists in MinIO
     *
     * @param string $path
     * @return bool
     */
    public function fileExists(string $path): bool
    {
        return Storage::disk($this->disk)->exists($path);
    }

    /**
     * Store file to MinIO with custom filename
     *
     * @param UploadedFile $file
     * @param string $folder
     * @return string The storage path
     */
    protected function storeFile(UploadedFile $file, string $folder): string
    {
        // Generate unique filename
        $timestamp = now()->format('YmdHis');
        $random = Str::random(8);
        $extension = $file->getClientOriginalExtension();
        $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);

        // Clean original name (remove special characters)
        $cleanName = Str::slug($originalName);

        // Final filename: timestamp_random_cleanname.ext
        $filename = "{$timestamp}_{$random}_{$cleanName}.{$extension}";

        // Full path: folder/filename
        $path = "{$folder}/{$filename}";

        // Store to MinIO
        Storage::disk($this->disk)->put($path, file_get_contents($file->getRealPath()));

        return $path;
    }

    /**
     * Get category folder name
     *
     * @param string|null $categoryName
     * @return string
     */
    protected function getCategoryFolder(?string $categoryName): string
    {
        if (!$categoryName) {
            return 'Lainnya'; // Default folder for uncategorized
        }

        // Map category names to folder names
        // This matches the folder structure in MinIO
        $categoryFolderMap = [
            'Olahraga' => 'Olahraga',
            'Laboratorium' => 'Laboratorium',
            'Kendaraan' => 'Kendaraan',
            'Multimedia' => 'Multimedia',
            'Ruangan' => 'Ruangan',
            'Elektronik' => 'Elektronik',
            'Furniture' => 'Furniture',
            'Alat Tulis' => 'Alat Tulis',
        ];

        // If category exists in map, use mapped folder
        // Otherwise, use category name as-is (for new categories)
        return $categoryFolderMap[$categoryName] ?? $categoryName;
    }
}
