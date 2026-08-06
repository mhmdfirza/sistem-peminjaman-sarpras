import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
export const scan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: scan.url(options),
    method: 'get',
})

scan.definition = {
    methods: ["get","head"],
    url: '/qr/scan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scan.url = (options?: RouteQueryOptions) => {
    return scan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: scan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: scan.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
const scanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::scan
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

scan.form = scanForm

/**
* @see \App\Http\Controllers\QrCodeController::validate
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
export const validate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validate.url(options),
    method: 'post',
})

validate.definition = {
    methods: ["post"],
    url: '/qr/validate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QrCodeController::validate
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
validate.url = (options?: RouteQueryOptions) => {
    return validate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QrCodeController::validate
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
validate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QrCodeController::validate
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
const validateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: validate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QrCodeController::validate
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
validateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: validate.url(options),
    method: 'post',
})

validate.form = validateForm

/**
* @see \App\Http\Controllers\QrCodeController::generate
* @see app/Http/Controllers/QrCodeController.php:29
* @route '/qr/generate'
*/
export const generate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

generate.definition = {
    methods: ["post"],
    url: '/qr/generate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QrCodeController::generate
* @see app/Http/Controllers/QrCodeController.php:29
* @route '/qr/generate'
*/
generate.url = (options?: RouteQueryOptions) => {
    return generate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QrCodeController::generate
* @see app/Http/Controllers/QrCodeController.php:29
* @route '/qr/generate'
*/
generate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QrCodeController::generate
* @see app/Http/Controllers/QrCodeController.php:29
* @route '/qr/generate'
*/
const generateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QrCodeController::generate
* @see app/Http/Controllers/QrCodeController.php:29
* @route '/qr/generate'
*/
generateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

generate.form = generateForm

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
export const show = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/qr/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
show.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        token: args.token,
    }

    return show.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
show.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
show.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
const showForm = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
showForm.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::show
* @see app/Http/Controllers/QrCodeController.php:71
* @route '/qr/{token}'
*/
showForm.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const qr = {
    scan: Object.assign(scan, scan),
    validate: Object.assign(validate, validate),
    generate: Object.assign(generate, generate),
    show: Object.assign(show, show),
}

export default qr