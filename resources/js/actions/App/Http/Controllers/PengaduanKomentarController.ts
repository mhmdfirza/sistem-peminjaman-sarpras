import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PengaduanKomentarController::store
* @see app/Http/Controllers/PengaduanKomentarController.php:15
* @route '/pengaduan/{pengaduan}/komentar'
*/
export const store = (args: { pengaduan: number | { id: number } } | [pengaduan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengaduan/{pengaduan}/komentar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PengaduanKomentarController::store
* @see app/Http/Controllers/PengaduanKomentarController.php:15
* @route '/pengaduan/{pengaduan}/komentar'
*/
store.url = (args: { pengaduan: number | { id: number } } | [pengaduan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengaduan: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { pengaduan: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            pengaduan: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        pengaduan: typeof args.pengaduan === 'object'
        ? args.pengaduan.id
        : args.pengaduan,
    }

    return store.definition.url
            .replace('{pengaduan}', parsedArgs.pengaduan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanKomentarController::store
* @see app/Http/Controllers/PengaduanKomentarController.php:15
* @route '/pengaduan/{pengaduan}/komentar'
*/
store.post = (args: { pengaduan: number | { id: number } } | [pengaduan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanKomentarController::store
* @see app/Http/Controllers/PengaduanKomentarController.php:15
* @route '/pengaduan/{pengaduan}/komentar'
*/
const storeForm = (args: { pengaduan: number | { id: number } } | [pengaduan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanKomentarController::store
* @see app/Http/Controllers/PengaduanKomentarController.php:15
* @route '/pengaduan/{pengaduan}/komentar'
*/
storeForm.post = (args: { pengaduan: number | { id: number } } | [pengaduan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

const PengaduanKomentarController = { store }

export default PengaduanKomentarController