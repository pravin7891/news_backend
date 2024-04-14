const cmsController = require('../controllers/frontend/cms');

exports.Routes = [
    { name : "policy", route : "/policy", handler : cmsController.policy, middlewares: [] },
    { name : "rd_view", route : "/:locale?/report/:slug([A-Za-z0-9\-\_]+)", handler : cmsController.reportView, middlewares: [] },
]