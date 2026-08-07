import UserController from './UserController'
import DepartemenController from './DepartemenController'
import CategoryController from './CategoryController'
import LocationController from './LocationController'
import ExecDashboardController from './ExecDashboardController'
import LaporanController from './LaporanController'
import ActivityLogController from './ActivityLogController'
import TrashController from './TrashController'
import PeminjamanController from './PeminjamanController'
import PengembalianController from './PengembalianController'
import SarprasController from './SarprasController'

const Admin = {
    UserController: Object.assign(UserController, UserController),
    DepartemenController: Object.assign(DepartemenController, DepartemenController),
    CategoryController: Object.assign(CategoryController, CategoryController),
    LocationController: Object.assign(LocationController, LocationController),
    ExecDashboardController: Object.assign(ExecDashboardController, ExecDashboardController),
    LaporanController: Object.assign(LaporanController, LaporanController),
    ActivityLogController: Object.assign(ActivityLogController, ActivityLogController),
    TrashController: Object.assign(TrashController, TrashController),
    PeminjamanController: Object.assign(PeminjamanController, PeminjamanController),
    PengembalianController: Object.assign(PengembalianController, PengembalianController),
    SarprasController: Object.assign(SarprasController, SarprasController),
}

export default Admin