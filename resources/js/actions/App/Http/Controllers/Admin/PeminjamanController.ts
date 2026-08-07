import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/peminjaman/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::create
* @see app/Http/Controllers/Admin/PeminjamanController.php:263
* @route '/peminjaman/create'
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
* @see \App\Http\Controllers\Admin\PeminjamanController::store
* @see app/Http/Controllers/Admin/PeminjamanController.php:322
* @route '/peminjaman'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/peminjaman',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::store
* @see app/Http/Controllers/Admin/PeminjamanController.php:322
* @route '/peminjaman'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::store
* @see app/Http/Controllers/Admin/PeminjamanController.php:322
* @route '/peminjaman'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::store
* @see app/Http/Controllers/Admin/PeminjamanController.php:322
* @route '/peminjaman'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::store
* @see app/Http/Controllers/Admin/PeminjamanController.php:322
* @route '/peminjaman'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/peminjaman',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::index
* @see app/Http/Controllers/Admin/PeminjamanController.php:24
* @route '/peminjaman'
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
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/peminjaman/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
show.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::show
* @see app/Http/Controllers/Admin/PeminjamanController.php:89
* @route '/peminjaman/{id}'
*/
showForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\PeminjamanController::requestExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/extend'
*/
export const requestExtension = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: requestExtension.url(args, options),
    method: 'post',
})

requestExtension.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/extend',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::requestExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/extend'
*/
requestExtension.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return requestExtension.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::requestExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/extend'
*/
requestExtension.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: requestExtension.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::requestExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/extend'
*/
const requestExtensionForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: requestExtension.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::requestExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/extend'
*/
requestExtensionForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: requestExtension.url(args, options),
    method: 'post',
})

requestExtension.form = requestExtensionForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::getUnavailableDates
* @see app/Http/Controllers/Admin/PeminjamanController.php:505
* @route '/peminjaman/{id}/check-availability-dates'
*/
export const getUnavailableDates = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: getUnavailableDates.url(args, options),
    method: 'post',
})

getUnavailableDates.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/check-availability-dates',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::getUnavailableDates
* @see app/Http/Controllers/Admin/PeminjamanController.php:505
* @route '/peminjaman/{id}/check-availability-dates'
*/
getUnavailableDates.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return getUnavailableDates.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::getUnavailableDates
* @see app/Http/Controllers/Admin/PeminjamanController.php:505
* @route '/peminjaman/{id}/check-availability-dates'
*/
getUnavailableDates.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: getUnavailableDates.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::getUnavailableDates
* @see app/Http/Controllers/Admin/PeminjamanController.php:505
* @route '/peminjaman/{id}/check-availability-dates'
*/
const getUnavailableDatesForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: getUnavailableDates.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::getUnavailableDates
* @see app/Http/Controllers/Admin/PeminjamanController.php:505
* @route '/peminjaman/{id}/check-availability-dates'
*/
getUnavailableDatesForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: getUnavailableDates.url(args, options),
    method: 'post',
})

getUnavailableDates.form = getUnavailableDatesForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
export const generateQR = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateQR.url(args, options),
    method: 'get',
})

generateQR.definition = {
    methods: ["get","head"],
    url: '/peminjaman/{id}/qr',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
generateQR.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return generateQR.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
generateQR.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateQR.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
generateQR.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: generateQR.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
const generateQRForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: generateQR.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
generateQRForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: generateQR.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateQR
* @see app/Http/Controllers/Admin/PeminjamanController.php:386
* @route '/peminjaman/{id}/qr'
*/
generateQRForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: generateQR.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

generateQR.form = generateQRForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::checkAvailability
* @see app/Http/Controllers/Admin/PeminjamanController.php:442
* @route '/peminjaman/check-availability'
*/
export const checkAvailability = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkAvailability.url(options),
    method: 'post',
})

checkAvailability.definition = {
    methods: ["post"],
    url: '/peminjaman/check-availability',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::checkAvailability
* @see app/Http/Controllers/Admin/PeminjamanController.php:442
* @route '/peminjaman/check-availability'
*/
checkAvailability.url = (options?: RouteQueryOptions) => {
    return checkAvailability.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::checkAvailability
* @see app/Http/Controllers/Admin/PeminjamanController.php:442
* @route '/peminjaman/check-availability'
*/
checkAvailability.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkAvailability.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::checkAvailability
* @see app/Http/Controllers/Admin/PeminjamanController.php:442
* @route '/peminjaman/check-availability'
*/
const checkAvailabilityForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: checkAvailability.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::checkAvailability
* @see app/Http/Controllers/Admin/PeminjamanController.php:442
* @route '/peminjaman/check-availability'
*/
checkAvailabilityForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: checkAvailability.url(options),
    method: 'post',
})

checkAvailability.form = checkAvailabilityForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approve
* @see app/Http/Controllers/Admin/PeminjamanController.php:106
* @route '/peminjaman/{id}/approve'
*/
export const approve = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approve
* @see app/Http/Controllers/Admin/PeminjamanController.php:106
* @route '/peminjaman/{id}/approve'
*/
approve.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approve.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approve
* @see app/Http/Controllers/Admin/PeminjamanController.php:106
* @route '/peminjaman/{id}/approve'
*/
approve.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approve
* @see app/Http/Controllers/Admin/PeminjamanController.php:106
* @route '/peminjaman/{id}/approve'
*/
const approveForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approve
* @see app/Http/Controllers/Admin/PeminjamanController.php:106
* @route '/peminjaman/{id}/approve'
*/
approveForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

approve.form = approveForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::reject
* @see app/Http/Controllers/Admin/PeminjamanController.php:177
* @route '/peminjaman/{id}/reject'
*/
export const reject = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

reject.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::reject
* @see app/Http/Controllers/Admin/PeminjamanController.php:177
* @route '/peminjaman/{id}/reject'
*/
reject.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return reject.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::reject
* @see app/Http/Controllers/Admin/PeminjamanController.php:177
* @route '/peminjaman/{id}/reject'
*/
reject.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::reject
* @see app/Http/Controllers/Admin/PeminjamanController.php:177
* @route '/peminjaman/{id}/reject'
*/
const rejectForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reject.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::reject
* @see app/Http/Controllers/Admin/PeminjamanController.php:177
* @route '/peminjaman/{id}/reject'
*/
rejectForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reject.url(args, options),
    method: 'post',
})

reject.form = rejectForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approveExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/approve-extension'
*/
export const approveExtension = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveExtension.url(args, options),
    method: 'post',
})

approveExtension.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/approve-extension',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approveExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/approve-extension'
*/
approveExtension.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveExtension.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approveExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/approve-extension'
*/
approveExtension.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveExtension.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approveExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/approve-extension'
*/
const approveExtensionForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveExtension.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::approveExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/approve-extension'
*/
approveExtensionForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveExtension.url(args, options),
    method: 'post',
})

approveExtension.form = approveExtensionForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::rejectExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/reject-extension'
*/
export const rejectExtension = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectExtension.url(args, options),
    method: 'post',
})

rejectExtension.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/reject-extension',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::rejectExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/reject-extension'
*/
rejectExtension.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectExtension.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::rejectExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/reject-extension'
*/
rejectExtension.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectExtension.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::rejectExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/reject-extension'
*/
const rejectExtensionForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectExtension.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::rejectExtension
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/reject-extension'
*/
rejectExtensionForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectExtension.url(args, options),
    method: 'post',
})

rejectExtension.form = rejectExtensionForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
export const scanPickup = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: scanPickup.url(args, options),
    method: 'get',
})

scanPickup.definition = {
    methods: ["get","head"],
    url: '/peminjaman/{id}/scan-pickup',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
scanPickup.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return scanPickup.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
scanPickup.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: scanPickup.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
scanPickup.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: scanPickup.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
const scanPickupForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scanPickup.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
scanPickupForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scanPickup.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::scanPickup
* @see app/Http/Controllers/Admin/PeminjamanController.php:425
* @route '/peminjaman/{id}/scan-pickup'
*/
scanPickupForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scanPickup.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

scanPickup.form = scanPickupForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::submitPickupForm
* @see app/Http/Controllers/Admin/PeminjamanController.php:199
* @route '/peminjaman/{id}/submit-pickup'
*/
export const submitPickupForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitPickupForm.url(args, options),
    method: 'post',
})

submitPickupForm.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/submit-pickup',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::submitPickupForm
* @see app/Http/Controllers/Admin/PeminjamanController.php:199
* @route '/peminjaman/{id}/submit-pickup'
*/
submitPickupForm.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return submitPickupForm.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::submitPickupForm
* @see app/Http/Controllers/Admin/PeminjamanController.php:199
* @route '/peminjaman/{id}/submit-pickup'
*/
submitPickupForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitPickupForm.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::submitPickupForm
* @see app/Http/Controllers/Admin/PeminjamanController.php:199
* @route '/peminjaman/{id}/submit-pickup'
*/
const submitPickupFormForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: submitPickupForm.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::submitPickupForm
* @see app/Http/Controllers/Admin/PeminjamanController.php:199
* @route '/peminjaman/{id}/submit-pickup'
*/
submitPickupFormForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: submitPickupForm.url(args, options),
    method: 'post',
})

submitPickupForm.form = submitPickupFormForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateReturnQr
* @see app/Http/Controllers/Admin/PeminjamanController.php:472
* @route '/peminjaman/{id}/generate-return-qr'
*/
export const generateReturnQr = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateReturnQr.url(args, options),
    method: 'post',
})

generateReturnQr.definition = {
    methods: ["post"],
    url: '/peminjaman/{id}/generate-return-qr',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateReturnQr
* @see app/Http/Controllers/Admin/PeminjamanController.php:472
* @route '/peminjaman/{id}/generate-return-qr'
*/
generateReturnQr.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return generateReturnQr.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateReturnQr
* @see app/Http/Controllers/Admin/PeminjamanController.php:472
* @route '/peminjaman/{id}/generate-return-qr'
*/
generateReturnQr.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateReturnQr.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateReturnQr
* @see app/Http/Controllers/Admin/PeminjamanController.php:472
* @route '/peminjaman/{id}/generate-return-qr'
*/
const generateReturnQrForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateReturnQr.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::generateReturnQr
* @see app/Http/Controllers/Admin/PeminjamanController.php:472
* @route '/peminjaman/{id}/generate-return-qr'
*/
generateReturnQrForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateReturnQr.url(args, options),
    method: 'post',
})

generateReturnQr.form = generateReturnQrForm

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::updateStatus
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/status'
*/
export const updateStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateStatus.url(args, options),
    method: 'put',
})

updateStatus.definition = {
    methods: ["put"],
    url: '/peminjaman/{id}/status',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::updateStatus
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/status'
*/
updateStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::updateStatus
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/status'
*/
updateStatus.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateStatus.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::updateStatus
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/status'
*/
const updateStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PeminjamanController::updateStatus
* @see app/Http/Controllers/Admin/PeminjamanController.php:0
* @route '/peminjaman/{id}/status'
*/
updateStatusForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateStatus.form = updateStatusForm

const PeminjamanController = { create, store, index, show, requestExtension, getUnavailableDates, generateQR, checkAvailability, approve, reject, approveExtension, rejectExtension, scanPickup, submitPickupForm, generateReturnQr, updateStatus }

export default PeminjamanController