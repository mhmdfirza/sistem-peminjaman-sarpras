import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pengembalian',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::index
* @see app/Http/Controllers/Admin/PengembalianController.php:25
* @route '/pengembalian'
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
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pengembalian/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::create
* @see app/Http/Controllers/Admin/PengembalianController.php:54
* @route '/pengembalian/create'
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
* @see \App\Http\Controllers\Admin\PengembalianController::store
* @see app/Http/Controllers/Admin/PengembalianController.php:68
* @route '/pengembalian'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengembalian',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::store
* @see app/Http/Controllers/Admin/PengembalianController.php:68
* @route '/pengembalian'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::store
* @see app/Http/Controllers/Admin/PengembalianController.php:68
* @route '/pengembalian'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::store
* @see app/Http/Controllers/Admin/PengembalianController.php:68
* @route '/pengembalian'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::store
* @see app/Http/Controllers/Admin/PengembalianController.php:68
* @route '/pengembalian'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
export const show = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pengembalian/{pengembalian}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
show.url = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengembalian: args }
    }

    if (Array.isArray(args)) {
        args = {
            pengembalian: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        pengembalian: args.pengembalian,
    }

    return show.definition.url
            .replace('{pengembalian}', parsedArgs.pengembalian.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
show.get = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
show.head = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
const showForm = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
showForm.get = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::show
* @see app/Http/Controllers/Admin/PengembalianController.php:159
* @route '/pengembalian/{pengembalian}'
*/
showForm.head = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
export const edit = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengembalian/{pengembalian}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
edit.url = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengembalian: args }
    }

    if (Array.isArray(args)) {
        args = {
            pengembalian: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        pengembalian: args.pengembalian,
    }

    return edit.definition.url
            .replace('{pengembalian}', parsedArgs.pengembalian.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
edit.get = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
edit.head = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
const editForm = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
editForm.get = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::edit
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}/edit'
*/
editForm.head = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
export const update = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pengembalian/{pengembalian}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
update.url = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengembalian: args }
    }

    if (Array.isArray(args)) {
        args = {
            pengembalian: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        pengembalian: args.pengembalian,
    }

    return update.definition.url
            .replace('{pengembalian}', parsedArgs.pengembalian.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
update.put = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
update.patch = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
const updateForm = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
updateForm.put = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::update
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
updateForm.patch = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\PengembalianController::destroy
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
export const destroy = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pengembalian/{pengembalian}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::destroy
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
destroy.url = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengembalian: args }
    }

    if (Array.isArray(args)) {
        args = {
            pengembalian: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        pengembalian: args.pengembalian,
    }

    return destroy.definition.url
            .replace('{pengembalian}', parsedArgs.pengembalian.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::destroy
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
destroy.delete = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::destroy
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
const destroyForm = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::destroy
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/pengembalian/{pengembalian}'
*/
destroyForm.delete = (args: { pengembalian: string | number } | [pengembalian: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
export const returnChecklist = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: returnChecklist.url(args, options),
    method: 'get',
})

returnChecklist.definition = {
    methods: ["get","head"],
    url: '/pengembalian/checklist/{code}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
returnChecklist.url = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { code: args }
    }

    if (Array.isArray(args)) {
        args = {
            code: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        code: args.code,
    }

    return returnChecklist.definition.url
            .replace('{code}', parsedArgs.code.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
returnChecklist.get = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: returnChecklist.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
returnChecklist.head = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: returnChecklist.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
const returnChecklistForm = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: returnChecklist.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
returnChecklistForm.get = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: returnChecklist.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::returnChecklist
* @see app/Http/Controllers/Admin/PengembalianController.php:175
* @route '/pengembalian/checklist/{code}'
*/
returnChecklistForm.head = (args: { code: string | number } | [code: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: returnChecklist.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

returnChecklist.form = returnChecklistForm

/**
* @see \App\Http\Controllers\Admin\PengembalianController::scanQR
* @see app/Http/Controllers/Admin/PengembalianController.php:194
* @route '/pengembalian/scan-qr'
*/
export const scanQR = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scanQR.url(options),
    method: 'post',
})

scanQR.definition = {
    methods: ["post"],
    url: '/pengembalian/scan-qr',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::scanQR
* @see app/Http/Controllers/Admin/PengembalianController.php:194
* @route '/pengembalian/scan-qr'
*/
scanQR.url = (options?: RouteQueryOptions) => {
    return scanQR.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::scanQR
* @see app/Http/Controllers/Admin/PengembalianController.php:194
* @route '/pengembalian/scan-qr'
*/
scanQR.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scanQR.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::scanQR
* @see app/Http/Controllers/Admin/PengembalianController.php:194
* @route '/pengembalian/scan-qr'
*/
const scanQRForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: scanQR.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::scanQR
* @see app/Http/Controllers/Admin/PengembalianController.php:194
* @route '/pengembalian/scan-qr'
*/
scanQRForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: scanQR.url(options),
    method: 'post',
})

scanQR.form = scanQRForm

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
export const historyBySarpras = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historyBySarpras.url(args, options),
    method: 'get',
})

historyBySarpras.definition = {
    methods: ["get","head"],
    url: '/sarpras/{sarpras}/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyBySarpras.url = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return historyBySarpras.definition.url
            .replace('{sarpras}', parsedArgs.sarpras.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyBySarpras.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: historyBySarpras.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyBySarpras.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: historyBySarpras.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
const historyBySarprasForm = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: historyBySarpras.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyBySarprasForm.get = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: historyBySarpras.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengembalianController::historyBySarpras
* @see app/Http/Controllers/Admin/PengembalianController.php:0
* @route '/sarpras/{sarpras}/history'
*/
historyBySarprasForm.head = (args: { sarpras: string | number } | [sarpras: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: historyBySarpras.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

historyBySarpras.form = historyBySarprasForm

const PengembalianController = { index, create, store, show, edit, update, destroy, returnChecklist, scanQR, historyBySarpras }

export default PengembalianController