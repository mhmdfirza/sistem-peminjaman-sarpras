import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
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
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
export const getNextItemCode = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getNextItemCode.url(args, options),
    method: 'get',
})

getNextItemCode.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/next-item-code',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
getNextItemCode.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return getNextItemCode.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
getNextItemCode.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getNextItemCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
getNextItemCode.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getNextItemCode.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
const getNextItemCodeForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getNextItemCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
getNextItemCodeForm.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getNextItemCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getNextItemCode
* @see app/Http/Controllers/Admin/SarprasController.php:206
* @route '/sarpras/{sarpras}/next-item-code'
*/
getNextItemCodeForm.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getNextItemCode.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getNextItemCode.form = getNextItemCodeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
export const getItems = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getItems.url(args, options),
    method: 'get',
})

getItems.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/items',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
getItems.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return getItems.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
getItems.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getItems.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
getItems.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getItems.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
const getItemsForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getItems.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
getItemsForm.get = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getItems.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::getItems
* @see app/Http/Controllers/Admin/SarprasController.php:173
* @route '/sarpras/{sarpras}/items'
*/
getItemsForm.head = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getItems.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getItems.form = getItemsForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDeleteItems
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
export const bulkDeleteItems = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkDeleteItems.url(options),
    method: 'post',
})

bulkDeleteItems.definition = {
    methods: ["post"],
    url: '/sarpras/items/bulk-delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDeleteItems
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
bulkDeleteItems.url = (options?: RouteQueryOptions) => {
    return bulkDeleteItems.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDeleteItems
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
bulkDeleteItems.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkDeleteItems.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDeleteItems
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
const bulkDeleteItemsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDeleteItems.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkDeleteItems
* @see app/Http/Controllers/Admin/SarprasController.php:350
* @route '/sarpras/items/bulk-delete'
*/
bulkDeleteItemsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDeleteItems.url(options),
    method: 'post',
})

bulkDeleteItems.form = bulkDeleteItemsForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateItems
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
export const bulkUpdateItems = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdateItems.url(options),
    method: 'post',
})

bulkUpdateItems.definition = {
    methods: ["post"],
    url: '/sarpras/items/bulk-update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateItems
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
bulkUpdateItems.url = (options?: RouteQueryOptions) => {
    return bulkUpdateItems.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateItems
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
bulkUpdateItems.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulkUpdateItems.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateItems
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
const bulkUpdateItemsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdateItems.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::bulkUpdateItems
* @see app/Http/Controllers/Admin/SarprasController.php:363
* @route '/sarpras/items/bulk-update'
*/
bulkUpdateItemsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkUpdateItems.url(options),
    method: 'post',
})

bulkUpdateItems.form = bulkUpdateItemsForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::storeItem
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
export const storeItem = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeItem.url(args, options),
    method: 'post',
})

storeItem.definition = {
    methods: ["post"],
    url: '/sarpras/{sarpras}/items',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::storeItem
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
storeItem.url = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return storeItem.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::storeItem
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
storeItem.post = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeItem.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::storeItem
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
const storeItemForm = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeItem.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::storeItem
* @see app/Http/Controllers/Admin/SarprasController.php:186
* @route '/sarpras/{sarpras}/items'
*/
storeItemForm.post = (args: { sarpras: string | number | { id: string | number } } | [sarpras: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeItem.url(args, options),
    method: 'post',
})

storeItem.form = storeItemForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::updateItem
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
export const updateItem = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateItem.url(args, options),
    method: 'post',
})

updateItem.definition = {
    methods: ["post"],
    url: '/sarpras/items/{item}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::updateItem
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
updateItem.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateItem.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::updateItem
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
updateItem.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateItem.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::updateItem
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
const updateItemForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateItem.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::updateItem
* @see app/Http/Controllers/Admin/SarprasController.php:286
* @route '/sarpras/items/{item}'
*/
updateItemForm.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateItem.url(args, options),
    method: 'post',
})

updateItem.form = updateItemForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
export const destroyItem = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyItem.url(args, options),
    method: 'delete',
})

destroyItem.definition = {
    methods: ["delete"],
    url: '/sarpras/items/{item}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
destroyItem.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroyItem.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
destroyItem.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyItem.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
const destroyItemForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroyItem.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::destroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:306
* @route '/sarpras/items/{item}'
*/
destroyItemForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroyItem.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroyItem.form = destroyItemForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::restoreItem
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
export const restoreItem = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restoreItem.url(args, options),
    method: 'post',
})

restoreItem.definition = {
    methods: ["post"],
    url: '/sarpras/items/{item}/restore',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::restoreItem
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
restoreItem.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return restoreItem.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::restoreItem
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
restoreItem.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restoreItem.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::restoreItem
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
const restoreItemForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restoreItem.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::restoreItem
* @see app/Http/Controllers/Admin/SarprasController.php:314
* @route '/sarpras/items/{item}/restore'
*/
restoreItemForm.post = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restoreItem.url(args, options),
    method: 'post',
})

restoreItem.form = restoreItemForm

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
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
export const forceDestroyItem = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroyItem.url(args, options),
    method: 'delete',
})

forceDestroyItem.definition = {
    methods: ["delete"],
    url: '/sarpras/items/{item}/force',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
forceDestroyItem.url = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return forceDestroyItem.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
forceDestroyItem.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroyItem.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
const forceDestroyItemForm = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroyItem.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::forceDestroyItem
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/items/{item}/force'
*/
forceDestroyItemForm.delete = (args: { item: string | number } | [item: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroyItem.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

forceDestroyItem.form = forceDestroyItemForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
export const generateQrCode = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateQrCode.url(args, options),
    method: 'post',
})

generateQrCode.definition = {
    methods: ["post"],
    url: '/sarpras/{id}/generate-qr',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
generateQrCode.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return generateQrCode.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
generateQrCode.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateQrCode.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
const generateQrCodeForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateQrCode.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::generateQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/generate-qr'
*/
generateQrCodeForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateQrCode.url(args, options),
    method: 'post',
})

generateQrCode.form = generateQrCodeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
export const showQrCode = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showQrCode.url(args, options),
    method: 'get',
})

showQrCode.definition = {
    methods: ["get","head"],
    url: '/sarpras/{id}/qr-code',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
showQrCode.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return showQrCode.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
showQrCode.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showQrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
showQrCode.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showQrCode.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
const showQrCodeForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showQrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
showQrCodeForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showQrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::showQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/qr-code'
*/
showQrCodeForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showQrCode.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

showQrCode.form = showQrCodeForm

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
export const downloadQrCode = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadQrCode.url(args, options),
    method: 'get',
})

downloadQrCode.definition = {
    methods: ["get","head"],
    url: '/sarpras/{id}/download-qr',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrCode.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return downloadQrCode.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrCode.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadQrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrCode.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadQrCode.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
const downloadQrCodeForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadQrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrCodeForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadQrCode.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SarprasController::downloadQrCode
* @see app/Http/Controllers/Admin/SarprasController.php:0
* @route '/sarpras/{id}/download-qr'
*/
downloadQrCodeForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadQrCode.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

downloadQrCode.form = downloadQrCodeForm

const SarprasController = { index, create, store, show, edit, update, destroy, allIds, bulkDelete, bulkUpdateStatus, bulkUpdateLocation, getNextItemCode, getItems, bulkDeleteItems, bulkUpdateItems, storeItem, updateItem, destroyItem, restoreItem, forceDestroy, forceDestroyItem, generateQrCode, showQrCode, downloadQrCode }

export default SarprasController