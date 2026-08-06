import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import komentar from './komentar'
/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pengaduan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::index
* @see app/Http/Controllers/PengaduanController.php:19
* @route '/pengaduan'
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
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pengaduan/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::create
* @see app/Http/Controllers/PengaduanController.php:68
* @route '/pengaduan/create'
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
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:101
* @route '/pengaduan'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengaduan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:101
* @route '/pengaduan'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:101
* @route '/pengaduan'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:101
* @route '/pengaduan'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::store
* @see app/Http/Controllers/PengaduanController.php:101
* @route '/pengaduan'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
export const show = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pengaduan/{pengaduan}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
show.url = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{pengaduan}', parsedArgs.pengaduan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
show.get = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
show.head = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
const showForm = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
showForm.get = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::show
* @see app/Http/Controllers/PengaduanController.php:130
* @route '/pengaduan/{pengaduan}'
*/
showForm.head = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
export const edit = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengaduan/{pengaduan}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
edit.url = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengaduan: args }
    }

    if (Array.isArray(args)) {
        args = {
            pengaduan: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        pengaduan: args.pengaduan,
    }

    return edit.definition.url
            .replace('{pengaduan}', parsedArgs.pengaduan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
edit.get = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
edit.head = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
const editForm = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
editForm.get = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PengaduanController::edit
* @see app/Http/Controllers/PengaduanController.php:0
* @route '/pengaduan/{pengaduan}/edit'
*/
editForm.head = (args: { pengaduan: string | number } | [pengaduan: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
export const update = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pengaduan/{pengaduan}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
update.url = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{pengaduan}', parsedArgs.pengaduan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
update.put = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
update.patch = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
const updateForm = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
updateForm.put = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::update
* @see app/Http/Controllers/PengaduanController.php:166
* @route '/pengaduan/{pengaduan}'
*/
updateForm.patch = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\PengaduanController::destroy
* @see app/Http/Controllers/PengaduanController.php:241
* @route '/pengaduan/{pengaduan}'
*/
export const destroy = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pengaduan/{pengaduan}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\PengaduanController::destroy
* @see app/Http/Controllers/PengaduanController.php:241
* @route '/pengaduan/{pengaduan}'
*/
destroy.url = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{pengaduan}', parsedArgs.pengaduan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengaduanController::destroy
* @see app/Http/Controllers/PengaduanController.php:241
* @route '/pengaduan/{pengaduan}'
*/
destroy.delete = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\PengaduanController::destroy
* @see app/Http/Controllers/PengaduanController.php:241
* @route '/pengaduan/{pengaduan}'
*/
const destroyForm = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PengaduanController::destroy
* @see app/Http/Controllers/PengaduanController.php:241
* @route '/pengaduan/{pengaduan}'
*/
destroyForm.delete = (args: { pengaduan: string | number | { id: string | number } } | [pengaduan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const pengaduan = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    show: Object.assign(show, show),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    komentar: Object.assign(komentar, komentar),
}

export default pengaduan