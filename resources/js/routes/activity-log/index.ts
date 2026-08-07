import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/activity-log',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::index
* @see app/Http/Controllers/Admin/ActivityLogController.php:15
* @route '/admin/activity-log'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
export const show = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/admin/activity-log/{activity_log}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
show.url = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { activity_log: args }
    }

    if (Array.isArray(args)) {
        args = {
            activity_log: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        activity_log: args.activity_log,
    }

    return show.definition.url
            .replace('{activity_log}', parsedArgs.activity_log.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
show.get = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
show.head = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
const showForm = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
showForm.get = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ActivityLogController::show
* @see app/Http/Controllers/Admin/ActivityLogController.php:77
* @route '/admin/activity-log/{activity_log}'
*/
showForm.head = (args: { activity_log: string | number } | [activity_log: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const activityLog = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
}

export default activityLog