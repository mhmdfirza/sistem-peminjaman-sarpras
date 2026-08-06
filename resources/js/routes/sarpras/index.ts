import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import items from './items'
/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/sarpras',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::index
* @see app/Http/Controllers/Admin/SarprasController.php:21
* @route '/sarpras'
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
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/sarpras/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::create
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:82
* @route '/sarpras'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sarpras',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:82
* @route '/sarpras'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:82
* @route '/sarpras'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:82
* @route '/sarpras'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::store
* @see app/Http/Controllers/Admin/SarprasController.php:82
* @route '/sarpras'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
export const show = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
show.url = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: args.sarpras,
    }

    return show.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
show.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
show.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
const showForm = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
showForm.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::show
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}'
*/
showForm.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
export const edit = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
edit.url = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: args.sarpras,
    }

    return edit.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
edit.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
edit.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
const editForm = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
editForm.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::edit
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/edit'
*/
editForm.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
export const update = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/sarpras/{sarpras}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
update.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
update.put = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
update.patch = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
const updateForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
updateForm.put = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::update
* @see app/Http/Controllers/Admin/SarprasController.php:120
* @route '/sarpras/{sarpras}'
*/
updateForm.patch = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:160
* @route '/sarpras/{sarpras}'
*/
export const destroy = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/sarpras/{sarpras}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:160
* @route '/sarpras/{sarpras}'
*/
destroy.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:160
* @route '/sarpras/{sarpras}'
*/
destroy.delete = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroy
* @see app/Http/Controllers/Admin/SarprasController.php:160
* @route '/sarpras/{sarpras}'
*/
const destroyForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see app/Http/Controllers/Admin/SarprasController.php:160
* @route '/sarpras/{sarpras}'
*/
destroyForm.delete = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
export const allIds = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: allIds.url(options),
    method: 'get',
})

allIds.definition = {
    methods: ["get","head"],
    url: '/sarpras/all-ids',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
allIds.url = (options?: RouteQueryOptions) => {
    return allIds.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
allIds.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: allIds.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
allIds.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: allIds.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
const allIdsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: allIds.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
allIdsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: allIds.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::allIds
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/all-ids'
*/
allIdsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: allIds.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

allIds.form = allIdsForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-delete'
*/
export const bulkDelete = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkDelete.url(options),
    method: 'post',
})

bulkDelete.definition = {
    methods: ["post"],
    url: '/sarpras/bulk-delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-delete'
*/
bulkDelete.url = (options?: RouteQueryOptions) => {
    return bulkDelete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-delete'
*/
bulkDelete.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkDelete.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-delete'
*/
const bulkDeleteForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDelete.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDelete
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-delete'
*/
bulkDeleteForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDelete.url(options),
    method: 'post',
})

bulkDelete.form = bulkDeleteForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateStatus
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-status'
*/
export const bulkUpdateStatus = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdateStatus.url(options),
    method: 'post',
})

bulkUpdateStatus.definition = {
    methods: ["post"],
    url: '/sarpras/bulk-update-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateStatus
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-status'
*/
bulkUpdateStatus.url = (options?: RouteQueryOptions) => {
    return bulkUpdateStatus.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateStatus
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-status'
*/
bulkUpdateStatus.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdateStatus.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateStatus
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-status'
*/
const bulkUpdateStatusForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdateStatus.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateStatus
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-status'
*/
bulkUpdateStatusForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdateStatus.url(options),
    method: 'post',
})

bulkUpdateStatus.form = bulkUpdateStatusForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateLocation
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-location'
*/
export const bulkUpdateLocation = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdateLocation.url(options),
    method: 'post',
})

bulkUpdateLocation.definition = {
    methods: ["post"],
    url: '/sarpras/bulk-update-location',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateLocation
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-location'
*/
bulkUpdateLocation.url = (options?: RouteQueryOptions) => {
    return bulkUpdateLocation.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateLocation
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-location'
*/
bulkUpdateLocation.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdateLocation.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateLocation
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-location'
*/
const bulkUpdateLocationForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdateLocation.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateLocation
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/bulk-update-location'
*/
bulkUpdateLocationForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdateLocation.url(options),
    method: 'post',
})

bulkUpdateLocation.form = bulkUpdateLocationForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/force'
*/
export const forceDestroy = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

forceDestroy.definition = {
    methods: ["delete"],
    url: '/sarpras/{sarpras}/force',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/force'
*/
forceDestroy.url = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: args.sarpras,
    }

    return forceDestroy.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/force'
*/
forceDestroy.delete = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroy
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{sarpras}/force'
*/
const forceDestroyForm = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @route '/sarpras/{sarpras}/force'
*/
forceDestroyForm.delete = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

forceDestroy.form = forceDestroyForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
export const generateQr = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateQr.url(args, options),
    method: 'post',
})

generateQr.definition = {
    methods: ["post"],
    url: '/sarpras/{id}/generate-qr',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
generateQr.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return generateQr.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
generateQr.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateQr.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
const generateQrForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateQr.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
generateQrForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateQr.url(args, options),
    method: 'post',
})

generateQr.form = generateQrForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
export const qrCode = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: qrCode.url(args, options),
    method: 'get',
})

qrCode.definition = {
    methods: ["get","head"],
    url: '/sarpras/{id}/qr-code',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
qrCode.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return qrCode.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
qrCode.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: qrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
qrCode.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: qrCode.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
const qrCodeForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: qrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
qrCodeForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: qrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::qrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
qrCodeForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: qrCode.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

qrCode.form = qrCodeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
export const downloadQr = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadQr.url(args, options),
    method: 'get',
})

downloadQr.definition = {
    methods: ["get","head"],
    url: '/sarpras/{id}/download-qr',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQr.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return downloadQr.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQr.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadQr.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQr.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadQr.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
const downloadQrForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadQr.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadQr.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQr
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadQr.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

downloadQr.form = downloadQrForm

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
export const history = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(args, options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
history.url = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sarpras: args }
    }

    if (Array.isArray(args)) {
        args = {
            sarpras: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sarpras: args.sarpras,
    }

    return history.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
history.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
history.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
const historyForm = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: history.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyForm.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: history.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::history
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyForm.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: history.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

history.form = historyForm

const sarpras = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    show: Object.assign(show, show),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    allIds: Object.assign(allIds, allIds),
    bulkDelete: Object.assign(bulkDelete, bulkDelete),
    bulkUpdateStatus: Object.assign(bulkUpdateStatus, bulkUpdateStatus),
    bulkUpdateLocation: Object.assign(bulkUpdateLocation, bulkUpdateLocation),
    items: Object.assign(items, items),
    forceDestroy: Object.assign(forceDestroy, forceDestroy),
    generateQr: Object.assign(generateQr, generateQr),
    qrCode: Object.assign(qrCode, qrCode),
    downloadQr: Object.assign(downloadQr, downloadQr),
    history: Object.assign(history, history),
}

export default sarpras