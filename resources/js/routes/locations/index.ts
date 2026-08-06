import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\LocationController::moveItems
* @see app/Http/Controllers/Admin/LocationController.php:169
* @route '/admin/locations/move-items'
*/
export const moveItems = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: moveItems.url(options),
    method: 'post',
})

moveItems.definition = {
    methods: ["post"],
    url: '/admin/locations/move-items',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::moveItems
* @see app/Http/Controllers/Admin/LocationController.php:169
* @route '/admin/locations/move-items'
*/
moveItems.url = (options?: RouteQueryOptions) => {
    return moveItems.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::moveItems
* @see app/Http/Controllers/Admin/LocationController.php:169
* @route '/admin/locations/move-items'
*/
moveItems.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: moveItems.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::moveItems
* @see app/Http/Controllers/Admin/LocationController.php:169
* @route '/admin/locations/move-items'
*/
const moveItemsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: moveItems.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::moveItems
* @see app/Http/Controllers/Admin/LocationController.php:169
* @route '/admin/locations/move-items'
*/
moveItemsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: moveItems.url(options),
    method: 'post',
})

moveItems.form = moveItemsForm

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/locations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::index
* @see app/Http/Controllers/Admin/LocationController.php:21
* @route '/admin/locations'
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
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/locations/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::create
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/create'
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
* @see \App\Http\Controllers\Admin\LocationController::store
* @see app/Http/Controllers/Admin/LocationController.php:92
* @route '/admin/locations'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/locations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::store
* @see app/Http/Controllers/Admin/LocationController.php:92
* @route '/admin/locations'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::store
* @see app/Http/Controllers/Admin/LocationController.php:92
* @route '/admin/locations'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::store
* @see app/Http/Controllers/Admin/LocationController.php:92
* @route '/admin/locations'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::store
* @see app/Http/Controllers/Admin/LocationController.php:92
* @route '/admin/locations'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
export const show = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/admin/locations/{location}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
show.url = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { location: args }
    }

    if (Array.isArray(args)) {
        args = {
            location: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        location: args.location,
    }

    return show.definition.url
            .replace('{location}', parsedArgs.location.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
show.get = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
show.head = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
const showForm = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
showForm.get = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::show
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}'
*/
showForm.head = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
export const edit = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/locations/{location}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
edit.url = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { location: args }
    }

    if (Array.isArray(args)) {
        args = {
            location: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        location: args.location,
    }

    return edit.definition.url
            .replace('{location}', parsedArgs.location.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
edit.get = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
edit.head = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
const editForm = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
editForm.get = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::edit
* @see app/Http/Controllers/Admin/LocationController.php:0
* @route '/admin/locations/{location}/edit'
*/
editForm.head = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
export const update = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/admin/locations/{location}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
update.url = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { location: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { location: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            location: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        location: typeof args.location === 'object'
        ? args.location.id
        : args.location,
    }

    return update.definition.url
            .replace('{location}', parsedArgs.location.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
update.put = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
update.patch = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
const updateForm = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
updateForm.put = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::update
* @see app/Http/Controllers/Admin/LocationController.php:111
* @route '/admin/locations/{location}'
*/
updateForm.patch = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\LocationController::destroy
* @see app/Http/Controllers/Admin/LocationController.php:129
* @route '/admin/locations/{location}'
*/
export const destroy = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/locations/{location}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::destroy
* @see app/Http/Controllers/Admin/LocationController.php:129
* @route '/admin/locations/{location}'
*/
destroy.url = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { location: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { location: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            location: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        location: typeof args.location === 'object'
        ? args.location.id
        : args.location,
    }

    return destroy.definition.url
            .replace('{location}', parsedArgs.location.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::destroy
* @see app/Http/Controllers/Admin/LocationController.php:129
* @route '/admin/locations/{location}'
*/
destroy.delete = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::destroy
* @see app/Http/Controllers/Admin/LocationController.php:129
* @route '/admin/locations/{location}'
*/
const destroyForm = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::destroy
* @see app/Http/Controllers/Admin/LocationController.php:129
* @route '/admin/locations/{location}'
*/
destroyForm.delete = (args: { location: string | number | { id: string | number } } | [location: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\LocationController::restore
* @see app/Http/Controllers/Admin/LocationController.php:144
* @route '/admin/locations/{location}/restore'
*/
export const restore = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

restore.definition = {
    methods: ["post"],
    url: '/admin/locations/{location}/restore',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::restore
* @see app/Http/Controllers/Admin/LocationController.php:144
* @route '/admin/locations/{location}/restore'
*/
restore.url = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { location: args }
    }

    if (Array.isArray(args)) {
        args = {
            location: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        location: args.location,
    }

    return restore.definition.url
            .replace('{location}', parsedArgs.location.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::restore
* @see app/Http/Controllers/Admin/LocationController.php:144
* @route '/admin/locations/{location}/restore'
*/
restore.post = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::restore
* @see app/Http/Controllers/Admin/LocationController.php:144
* @route '/admin/locations/{location}/restore'
*/
const restoreForm = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restore.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::restore
* @see app/Http/Controllers/Admin/LocationController.php:144
* @route '/admin/locations/{location}/restore'
*/
restoreForm.post = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restore.url(args, options),
    method: 'post',
})

restore.form = restoreForm

/**
* @see \App\Http\Controllers\Admin\LocationController::forceDestroy
* @see app/Http/Controllers/Admin/LocationController.php:155
* @route '/admin/locations/{location}/force'
*/
export const forceDestroy = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

forceDestroy.definition = {
    methods: ["delete"],
    url: '/admin/locations/{location}/force',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\LocationController::forceDestroy
* @see app/Http/Controllers/Admin/LocationController.php:155
* @route '/admin/locations/{location}/force'
*/
forceDestroy.url = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { location: args }
    }

    if (Array.isArray(args)) {
        args = {
            location: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        location: args.location,
    }

    return forceDestroy.definition.url
            .replace('{location}', parsedArgs.location.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\LocationController::forceDestroy
* @see app/Http/Controllers/Admin/LocationController.php:155
* @route '/admin/locations/{location}/force'
*/
forceDestroy.delete = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDestroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::forceDestroy
* @see app/Http/Controllers/Admin/LocationController.php:155
* @route '/admin/locations/{location}/force'
*/
const forceDestroyForm = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\LocationController::forceDestroy
* @see app/Http/Controllers/Admin/LocationController.php:155
* @route '/admin/locations/{location}/force'
*/
forceDestroyForm.delete = (args: { location: string | number } | [location: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: forceDestroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

forceDestroy.form = forceDestroyForm

const locations = {
    moveItems: Object.assign(moveItems, moveItems),
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    show: Object.assign(show, show),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    restore: Object.assign(restore, restore),
    forceDestroy: Object.assign(forceDestroy, forceDestroy),
}

export default locations