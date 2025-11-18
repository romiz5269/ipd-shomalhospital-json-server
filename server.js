
const server = require("json-server").create();
const router = require("json-server").router("db.json");
const middlewares = require("json-server").defaults();

server.use(middlewares);
server.use(router);

server.listen(4000, () => {
  console.log("JSON Server running at http://localhost:4000");
});
