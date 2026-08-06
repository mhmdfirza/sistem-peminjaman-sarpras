import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
export const peminjaman = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: peminjaman.url(options),
    method: 'get',
})

peminjaman.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/peminjaman',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
peminjaman.url = (options?: RouteQueryOptions) => {
    return peminjaman.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
peminjaman.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: peminjaman.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
peminjaman.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: peminjaman.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
const peminjamanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: peminjaman.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
peminjamanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: peminjaman.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::peminjaman
* @see app/Http/Controllers/Admin/LaporanController.php:22
* @route '/admin/laporan/peminjaman'
*/
peminjamanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: peminjaman.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

peminjaman.form = peminjamanForm

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
export const pengembalian = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengembalian.url(options),
    method: 'get',
})

pengembalian.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/pengembalian',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
pengembalian.url = (options?: RouteQueryOptions) => {
    return pengembalian.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
pengembalian.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengembalian.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
pengembalian.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengembalian.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
const pengembalianForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengembalian.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
pengembalianForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengembalian.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengembalian
* @see app/Http/Controllers/Admin/LaporanController.php:65
* @route '/admin/laporan/pengembalian'
*/
pengembalianForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengembalian.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pengembalian.form = pengembalianForm

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
export const kondisiBarang = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kondisiBarang.url(options),
    method: 'get',
})

kondisiBarang.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/kondisi-barang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
kondisiBarang.url = (options?: RouteQueryOptions) => {
    return kondisiBarang.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
kondisiBarang.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kondisiBarang.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
kondisiBarang.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kondisiBarang.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
const kondisiBarangForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kondisiBarang.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
kondisiBarangForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kondisiBarang.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::kondisiBarang
* @see app/Http/Controllers/Admin/LaporanController.php:96
* @route '/admin/laporan/kondisi-barang'
*/
kondisiBarangForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kondisiBarang.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

kondisiBarang.form = kondisiBarangForm

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
export const pengaduan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengaduan.url(options),
    method: 'get',
})

pengaduan.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/pengaduan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
pengaduan.url = (options?: RouteQueryOptions) => {
    return pengaduan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
pengaduan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengaduan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
pengaduan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengaduan.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
const pengaduanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengaduan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
pengaduanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengaduan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::pengaduan
* @see app/Http/Controllers/Admin/LaporanController.php:138
* @route '/admin/laporan/pengaduan'
*/
pengaduanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengaduan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pengaduan.form = pengaduanForm

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
export const assetHealth = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: assetHealth.url(options),
    method: 'get',
})

assetHealth.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/asset-health',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
assetHealth.url = (options?: RouteQueryOptions) => {
    return assetHealth.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
assetHealth.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: assetHealth.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
assetHealth.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: assetHealth.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
const assetHealthForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: assetHealth.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
assetHealthForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: assetHealth.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::assetHealth
* @see app/Http/Controllers/Admin/LaporanController.php:168
* @route '/admin/laporan/asset-health'
*/
assetHealthForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: assetHealth.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

assetHealth.form = assetHealthForm

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
export const exportPdf = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(args, options),
    method: 'get',
})

exportPdf.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/{type}/export-pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
exportPdf.url = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { type: args }
    }

    if (Array.isArray(args)) {
        args = {
            type: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        type: args.type,
    }

    return exportPdf.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
exportPdf.get = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
exportPdf.head = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportPdf.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
const exportPdfForm = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportPdf.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
exportPdfForm.get = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportPdf.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportPdf
* @see app/Http/Controllers/Admin/LaporanController.php:360
* @route '/admin/laporan/{type}/export-pdf'
*/
exportPdfForm.head = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportPdf.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

exportPdf.form = exportPdfForm

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
export const exportExcel = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportExcel.url(args, options),
    method: 'get',
})

exportExcel.definition = {
    methods: ["get","head"],
    url: '/admin/laporan/{type}/export-excel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
exportExcel.url = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { type: args }
    }

    if (Array.isArray(args)) {
        args = {
            type: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        type: args.type,
    }

    return exportExcel.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
exportExcel.get = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportExcel.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
exportExcel.head = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportExcel.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
const exportExcelForm = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportExcel.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
exportExcelForm.get = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportExcel.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LaporanController::exportExcel
* @see app/Http/Controllers/Admin/LaporanController.php:409
* @route '/admin/laporan/{type}/export-excel'
*/
exportExcelForm.head = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportExcel.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

exportExcel.form = exportExcelForm

const laporan = {
    peminjaman: Object.assign(peminjaman, peminjaman),
    pengembalian: Object.assign(pengembalian, pengembalian),
    kondisiBarang: Object.assign(kondisiBarang, kondisiBarang),
    pengaduan: Object.assign(pengaduan, pengaduan),
    assetHealth: Object.assign(assetHealth, assetHealth),
    exportPdf: Object.assign(exportPdf, exportPdf),
    exportExcel: Object.assign(exportExcel, exportExcel),
}

export default laporan