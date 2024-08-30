// const cmsController = require('../controllers/frontend/cms');
import * as cmsController from "../controllers/frontend/cms.js";
const Routes = [
    { name : "policy", route : "/policy", handler : cmsController.policy, middlewares: [] },
    { name : "rd_view", route : "/:locale?/report/:slug([A-Za-z0-9\-\_]+)", handler : cmsController.reportView, middlewares: [] },
]

export {
    Routes
}