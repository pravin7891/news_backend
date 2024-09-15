//const app = require('./app');
import app from "./app";
import { logger } from "@services";
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    //console.log(app._router.stack)
    logger.debug(`App running on ${PORT}`);
});

