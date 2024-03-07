const cmsController = require('../controllers/frontend/cms');
exports.staticRoutes = {
    policy: {
        name: 'policy',
        route: '/policy',
    },
    rd_view: {
        name: 'rd_view',
        route: '/:locale?/report/:slug([A-Za-z0-9\-\_]+)',
    }
}
exports.Routes = [
    {
        ...this.staticRoutes.policy,
        handler: cmsController.policy,
        middlewares: []
    },
    {
        ...this.staticRoutes.rd_view,
        handler: cmsController.reportView,
        middlewares: []
    }
]