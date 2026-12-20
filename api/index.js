const Express = require("express");
const { config } = require("./config/config.js");
const { routerApi } = require("./routes/index.js");
const {
  errorHandler,
  boomErrorHandler,
} = require("./middlewares/errorHandler.js");
const { checkApiKey } = require("./middlewares/authHandler.js");

const app = Express();
const { port } = config;
app.use(Express.json());

app.get("/api", (req, res) => {
  res.send("Server on");
});

require("./utils/auth/index.js");
routerApi(app);
app.use(boomErrorHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
