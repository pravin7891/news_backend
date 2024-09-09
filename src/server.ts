//const app = require('./app');
import app from "./app";

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    //console.log(app._router.stack)
    console.log(`App running on ${PORT}`);
});

