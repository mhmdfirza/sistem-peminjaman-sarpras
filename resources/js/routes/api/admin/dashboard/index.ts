import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
export const stats = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stats.url(options),
    method: 'get',
})

stats.definition = {
    methods: ["get","head"],
    url: '/admin/api/dashboard/statistik',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
stats.url = (options?: RouteQueryOptions) => {
    return stats.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
stats.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stats.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
stats.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stats.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
const statsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stats.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
statsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stats.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DashboardController::stats
* @see app/Http/Controllers/DashboardController.php:16
* @route '/admin/api/dashboard/statistik'
*/
statsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stats.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

stats.form = statsForm

const dashboard = {
    stats: Object.assign(stats, stats),
}

export default dashboard