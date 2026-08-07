import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/executive-dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::index
* @see app/Http/Controllers/Admin/ExecDashboardController.php:24
* @route '/admin/executive-dashboard'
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
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
export const getData = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getData.url(options),
    method: 'get',
})

getData.definition = {
    methods: ["get","head"],
    url: '/admin/api/executive-dashboard/data',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
getData.url = (options?: RouteQueryOptions) => {
    return getData.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
getData.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getData.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
getData.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getData.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
const getDataForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getData.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
getDataForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getData.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::getData
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
getDataForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getData.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getData.form = getDataForm

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
export const exportPdf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})

exportPdf.definition = {
    methods: ["get","head"],
    url: '/admin/api/executive-dashboard/export-pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
exportPdf.url = (options?: RouteQueryOptions) => {
    return exportPdf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
exportPdf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
exportPdf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportPdf.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
const exportPdfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportPdf.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
exportPdfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportPdf.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportPdf
* @see app/Http/Controllers/Admin/ExecDashboardController.php:568
* @route '/admin/api/executive-dashboard/export-pdf'
*/
exportPdfForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportPdf.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

exportPdf.form = exportPdfForm

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
export const exportExcel = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportExcel.url(options),
    method: 'get',
})

exportExcel.definition = {
    methods: ["get","head"],
    url: '/admin/api/executive-dashboard/export-excel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
exportExcel.url = (options?: RouteQueryOptions) => {
    return exportExcel.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
exportExcel.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportExcel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
exportExcel.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportExcel.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
const exportExcelForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportExcel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
exportExcelForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportExcel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::exportExcel
* @see app/Http/Controllers/Admin/ExecDashboardController.php:584
* @route '/admin/api/executive-dashboard/export-excel'
*/
exportExcelForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: exportExcel.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

exportExcel.form = exportExcelForm

const ExecDashboardController = { index, getData, exportPdf, exportExcel }

export default ExecDashboardController