import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
export const data = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: data.url(options),
    method: 'get',
})

data.definition = {
    methods: ["get","head"],
    url: '/admin/api/executive-dashboard/data',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
data.url = (options?: RouteQueryOptions) => {
    return data.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
data.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
data.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: data.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
const dataForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
dataForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ExecDashboardController::data
* @see app/Http/Controllers/Admin/ExecDashboardController.php:38
* @route '/admin/api/executive-dashboard/data'
*/
dataForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: data.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

data.form = dataForm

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

const executiveDashboard = {
    data: Object.assign(data, data),
    exportPdf: Object.assign(exportPdf, exportPdf),
    exportExcel: Object.assign(exportExcel, exportExcel),
}

export default executiveDashboard