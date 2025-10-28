const express = require("express");
const cors = require('cors');
const app = express();
const config = require("config");
app.use(express.json());
app.use(cors());
app.use(
  config.get("app.prefixApiVersion"),
  require(`${__dirname}/../routers/web`)
);
module.exports = app;
