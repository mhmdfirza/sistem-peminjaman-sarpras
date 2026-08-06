import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
export const nextCode = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: nextCode.url(args, options),
    method: 'get',
})

nextCode.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/next-item-code',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
nextCode.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { sarpras: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: typeof args.sarpras === 'object'
        ? args.sarpras.id
        : args.sarpras,
    }

    return nextCode.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
nextCode.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: nextCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
nextCode.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: nextCode.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
const nextCodeForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: nextCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
nextCodeForm.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: nextCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::nextCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
nextCodeForm.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: nextCode.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

nextCode.form = nextCodeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
export const index = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/items',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
index.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { sarpras: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: typeof args.sarpras === 'object'
        ? args.sarpras.id
        : args.sarpras,
    }

    return index.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
index.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
index.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
const indexForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
indexForm.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
indexForm.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
export const bulkDelete = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkDelete.url(options),
    method: 'post',
})

bulkDelete.definition = {
    methods: ["post"],
    url: '/sarpras/items/bulk-delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
bulkDelete.url = (options?: RouteQueryOptions) => {
    return bulkDelete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
bulkDelete.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkDelete.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
const bulkDeleteForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDelete.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
bulkDeleteForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDelete.url(options),
    method: 'post',
})

bulkDelete.form = bulkDeleteForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdate
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
export const bulkUpdate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdate.url(options),
    method: 'post',
})

bulkUpdate.definition = {
    methods: ["post"],
    url: '/sarpras/items/bulk-update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdate
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
bulkUpdate.url = (options?: RouteQueryOptions) => {
    return bulkUpdate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdate
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
bulkUpdate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdate
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
const bulkUpdateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdate
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
bulkUpdateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdate.url(options),
    method: 'post',
})

bulkUpdate.form = bulkUpdateForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
export const store = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sarpras/{sarpras}/items',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
store.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { sarpras: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: typeof args.sarpras === 'object'
        ? args.sarpras.id
        : args.sarpras,
    }

    return store.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
store.post = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
const storeForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
storeForm.post = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
export const update = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/sarpras/items/{item}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
update.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    if (Array.isArray(args)) {
        args = {
            item: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        item: args.item,
    }

    return update.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
update.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
const updateForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
updateForm.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
export const destroy = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/sarpras/items/{item}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
destroy.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    if (Array.isArray(args)) {
        args = {
            item: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        item: args.item,
    }

    return destroy.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
destroy.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
const destroyForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
destroyForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::restore
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
export const restore = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

restore.definition = {
    methods: ["post"],
    url: '/sarpras/items/{item}/restore',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::restore
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
restore.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    if (Array.isArray(args)) {
        args = {
            item: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        item: args.item,
    }

    return restore.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::restore
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
restore.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::restore
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
const restoreForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restore.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::restore
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
restoreForm.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restore.url(args, options),
    method: 'post',
})

restore.form = restoreForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
export const forceDestroy = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

forceDestroy.definition = {
    methods: ["delete"],
    url: '/sarpras/items/{item}/force',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
forceDestroy.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    if (Array.isArray(args)) {
        args = {
            item: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        item: args.item,
    }

    return forceDestroy.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
forceDestroy.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
const forceDestroyForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
forceDestroyForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

forceDestroy.form = forceDestroyForm

const items = {
    nextCode: Object.assign(nextCode, nextCode),
    index: Object.assign(index, index),
    bulkDelete: Object.assign(bulkDelete, bulkDelete),
    bulkUpdate: Object.assign(bulkUpdate, bulkUpdate),
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    restore: Object.assign(restore, restore),
    forceDestroy: Object.assign(forceDestroy, forceDestroy),
}

export default items