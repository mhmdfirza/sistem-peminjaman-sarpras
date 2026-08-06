import Auth from './Auth'
import DashboardController from './DashboardController'
import Admin from './Admin'
import PengaduanController from './PengaduanController'
import PengaduanKomentarController from './PengaduanKomentarController'
import QrCodeController from './QrCodeController'
import Settings from './Settings'

const Controllers = {
    Auth: Object.assign(Auth, Auth),
    DashboardController: Object.assign(DashboardController, DashboardController),
    Admin: Object.assign(Admin, Admin),
    PengaduanController: Object.assign(PengaduanController, PengaduanController),
    PengaduanKomentarController: Object.assign(PengaduanKomentarController, PengaduanKomentarController),
    QrCodeController: Object.assign(QrCodeController, QrCodeController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers