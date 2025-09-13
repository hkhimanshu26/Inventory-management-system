require("dotenv").config();
const { PUBLIC_DATA } = require("./constant");
const app = require("./src/app");
app.listen(PUBLIC_DATA.port, () => {
    console.log(`the app is running at http:localhost:${PUBLIC_DATA.port}`);
})