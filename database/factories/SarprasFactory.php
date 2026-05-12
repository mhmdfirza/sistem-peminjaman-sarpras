<?php

namespace Database\Factories;

use App\Models\Sarpras;
use App\Models\Category;
use App\Models\Lokasi;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Sarpras>
 */
class SarprasFactory extends Factory
{
    protected $model = Sarpras::class;

    /**
     * Mapping kategori ke array nama barang yang relevan
     * Ini memastikan nama barang tidak random dan sesuai kategori
     */
    private function getItemsByCategory(string $categoryName): array
    {
        $itemsMap = [
            'Elektronik' => [
                'Laptop Asus VivoBook',
                'Laptop Lenovo ThinkPad',
                'Laptop HP Pavilion',
                'Komputer Desktop Dell OptiPlex',
                'Komputer Desktop Lenovo IdeaCentre',
                'Printer Canon Pixma',
                'Printer Epson L3110',
                'Printer HP LaserJet',
                'Scanner Canon LiDE',
                'UPS APC 650VA',
                'Stabilizer Matsunaga',
                'Mouse Logitech M170',
                'Keyboard Logitech K120',
                'Webcam Logitech C270',
                'Speaker Logitech Z120',
                'Headset Logitech H111',
                'Monitor LED LG 19"',
                'Monitor LED Samsung 22"',
                'Hard Disk External Seagate 1TB',
            ],
            'Furniture' => [
                'Meja Guru Kayu Jati',
                'Meja Siswa Besi',
                'Kursi Lipat Chitose',
                'Kursi Putar Staff',
                'Kursi Tamu Minimalis',
                'Lemari Arsip Besi 4 Locker',
                'Lemari Kayu 2 Pintu',
                'Rak Buku Kayu 5 Tingkat',
                'Papan Tulis Whiteboard',
                'Papan Pengumuman Cork Board',
                'Filing Cabinet 4 Laci',
                'Meja Rapat Oval',
                'Sofa 3 Dudukan',
                'Meja Komputer Ergonomis',
            ],
            'Alat Tulis' => [
                'Pulpen Snowman 0.5mm',
                'Pensil 2B Faber Castell',
                'Penghapus Steadtler',
                'Penggaris 30cm Butterfly',
                'Spidol Whiteboard Snowman',
                'Spidol Permanent Artline',
                'Kertas HVS A4 80gsm',
                'Kertas F4 70gsm',
                'Buku Tulis 38 Lembar',
                'Stapler Kenko HD-10',
                'Isi Stapler Max No.10',
                'Gunting Kenko',
                'Lakban Coklat Daimaru',
                'Lakban Bening Daimaru',
                'Amplop Coklat F4',
                'Klip Kertas',
                'Penjepit Kertas Binder Clip 155',
            ],
            'Olahraga' => [
                'Bola Sepak Nike Mercurial',
                'Bola Basket Molten GG7X',
                'Bola Voli Mikasa MVA200',
                'Raket Badminton Yonex Astrox',
                'Shuttlecock Yonex AS-50',
                'Net Badminton',
                'Net Voli Official',
                'Matras Senam 2x1 meter',
                'Cone Latihan',
                'Peluit Fox 40',
                'Stopwatch Digital Casio',
                'Rompi Latihan Olahraga',
                'Tiang Gawang Futsal',
                'Ring Basket Portable',
                'Bola Tenis Dunlop',
            ],
            'Laboratorium' => [
                'Mikroskop Olympus CX23',
                'Tabung Reaksi Pyrex 15ml',
                'Gelas Ukur Pyrex 250ml',
                'Pipet Tetes',
                'Bunsen Burner',
                'Erlenmeyer Flask 500ml',
                'Beaker Glass 1000ml',
                'Petri Dish 90mm',
                'pH Meter Digital',
                'Termometer Laboratorium -10 sampai 110C',
                'Timbangan Digital 0.01g',
                'Spatula Stainless Steel',
                'Kaca Arloji',
                'Mortar dan Alu Porselen',
                'Labu Ukur 100ml',
                'Cawan Penguap',
            ],
            'Kendaraan' => [
                'Mobil Avanza 2020',
                'Mobil Innova Reborn 2021',
                'Motor Honda Beat 2022',
                'Motor Yamaha NMAX 2021',
                'Sepeda Polygon Xtrada',
                'Sepeda Lipat Dahon',
            ],
            'Kebersihan' => [
                'Sapu Lidi',
                'Sapu Ijuk',
                'Pel Mikrofiber',
                'Ember Plastik 20 Liter',
                'Kain Lap Microfiber',
                'Pengki Sampah',
                'Tempat Sampah 50 Liter',
                'Pembersih Lantai Super Pel',
                'Pewangi Ruangan Glade',
                'Sabun Cuci Tangan Lifebuoy',
                'Tissue Gulung',
                'Kemoceng',
                'Sikat WC',
                'Pengharum Toilet',
            ],
            'Multimedia' => [
                'Proyektor Epson EB-X06',
                'Proyektor BenQ MH535',
                'Layar Proyektor 100 inch',
                'Speaker Active TOA 15 inch',
                'Microphone Wireless Shure',
                'Microphone Kabel Yamaha',
                'Kamera DSLR Canon EOS 700D',
                'Kamera Mirrorless Sony A6000',
                'Tripod Takara ECO-173A',
                'Mixer Audio Yamaha MG10XU',
                'Sound System Portable',
                'Lighting LED Par Light',
                'Kabel HDMI 5 Meter',
                'Kabel Audio XLR Canon',
            ],
            'Ruangan' => [
                'Lab Komputer RPL 1',
                'Lab Komputer TKJ 1',
                'Lab Kimia',
                'Lab Fisika',
                'Ruang Kelas X RPL 1',
                'Ruang Kelas XI TKJ 2',
                'Ruang Guru',
                'Ruang Kepala Sekolah',
                'Ruang Tata Usaha',
                'Perpustakaan',
                'Aula Serbaguna',
                'Gudang Olahraga',
                'Gudang Umum',
            ],
        ];

        return $itemsMap[$categoryName] ?? ['Item ' . $categoryName];
    }

    /**
     * Tentukan apakah kategori ini umumnya asset atau consumable
     */
    private function getKeteranganByCategory(string $categoryName): string
    {
        $consumableCategories = ['Alat Tulis', 'Kebersihan'];
        return in_array($categoryName, $consumableCategories) ? 'consumable' : 'asset';
    }

    /**
     * Tentukan range jumlah stok yang realistis per kategori
     */
    private function getStokRange(string $categoryName): array
    {
        $stokRanges = [
            'Elektronik' => [1, 20],
            'Furniture' => [10, 50],
            'Alat Tulis' => [50, 500],  // consumable, stok lebih banyak
            'Olahraga' => [5, 30],
            'Laboratorium' => [10, 100],
            'Kendaraan' => [1, 5],
            'Kebersihan' => [20, 200],  // consumable
            'Multimedia' => [1, 10],
            'Ruangan' => [1, 1],  // ruangan hanya 1 unit
        ];

        return $stokRanges[$categoryName] ?? [1, 10];
    }

    /**
     * Tentukan frekuensi maintenance yang realistis per kategori
     */
    private function getFrekuensiMaintenanceByCategory(string $categoryName): ?int
    {
        $frekuensiMap = [
            'Elektronik' => [30, 90, 180],     // Elektronik butuh maintenance berkala (bulanan, triwulan, semesteran)
            'Furniture' => [180, 365],                  // Furniture jarang maintenance (semesteran, tahunan)
            'Alat Tulis' => null,                                       // Consumable, tidak perlu maintenance
            'Olahraga' => [7, 30],                     // Peralatan olahraga sering dipakai (mingguan, bulanan)
            'Laboratorium' => [30, 90],                 // Alat lab perlu kalibrasi rutin (bulanan, triwulan)
            'Kendaraan' => [7, 30],                    // Kendaraan butuh maintenance rutin (mingguan, bulanan)
            'Kebersihan' => null,                                       // Consumable, tidak perlu maintenance
            'Multimedia' => [30, 90],                   // Multimedia butuh pengecekan (bulanan, triwulan)
            'Ruangan' => [1, 7],                       // Ruangan perlu kebersihan rutin (harian, mingguan)
        ];

        $frequencies = $frekuensiMap[$categoryName] ?? [30, 180];

        // Return null untuk consumable, random untuk yang lain
        return $frequencies ? fake()->randomElement($frequencies) : null;
    }

    /**
     * Generate kode sarpras yang unik
     */
    private function generateKode(): string
    {
        $date = now()->format('Ymd');
        // Gunakan microtime + random untuk memastikan unique
        $unique = substr(md5(microtime() . rand()), 0, 6);
        return "SRP-{$date}-{$unique}";
    }

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $category = Category::inRandomOrder()->first();
        if (!$category) {
            // Fallback for fresh migrate
            $category = Category::create(['nama_kategori' => 'Elektronik', 'deskripsi' => 'Legacy']);
        }

        $categoryName = $category->nama_kategori;
        $items = $this->getItemsByCategory($categoryName);
        $keterangan = $this->getKeteranganByCategory($categoryName);

        return [
            'kode' => $this->generateKode(),
            'nama' => fake()->randomElement($items),
            'merk_tipe' => fake()->randomElement(['Asus', 'Lenovo', 'HP', 'Dell', 'Canon', 'Epson', 'Logitech', 'Sony', 'Honda', 'Yamaha']),
            'spesifikasi' => fake()->sentence(10),
            'image' => '',
            'keterangan' => $keterangan,
            'category_id' => $category->id,
            'frekuensi_maintenance' => $this->getFrekuensiMaintenanceByCategory($categoryName),
            'lokasi_id' => Lokasi::inRandomOrder()->first()?->id,
        ];
    }
}
