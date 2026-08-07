import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
export const scanPage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: scanPage.url(options),
    method: 'get',
})

scanPage.definition = {
    methods: ["get","head"],
    url: '/qr/scan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanPage.url = (options?: RouteQueryOptions) => {
    return scanPage.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanPage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: scanPage.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanPage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: scanPage.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
const scanPageForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scanPage.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanPageForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scanPage.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\QrCodeController::scanPage
* @see app/Http/Controllers/QrCodeController.php:21
* @route '/qr/scan'
*/
scanPageForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: scanPage.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

scanPage.form = scanPageForm

/**
* @see \App\Http\Controllers\QrCodeController::validateToken
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
export const validateToken = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validateToken.url(options),
    method: 'post',
})

validateToken.definition = {
    methods: ["post"],
    url: '/qr/validate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QrCodeController::validateToken
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
validateToken.url = (options?: RouteQueryOptions) => {
    return validateToken.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QrCodeController::validateToken
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
validateToken.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: validateToken.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QrCodeController::validateToken
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
const validateTokenForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: validateToken.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\QrCodeController::validateToken
* @see app/Http/Controllers/QrCodeController.php:87
* @route '/qr/validate'
*/
validateTokenForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: validateToken.url(options),
    method: 'post',
})

validateToken.form = validateTokenForm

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

const QrCodeController = { scanPage, validateToken, generate, show }

export default QrCodeController