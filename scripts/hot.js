process.env.NODE_ENV = "development";

const fs = require("fs-extra");
const paths = require("react-scripts/config/paths");
const webpack = require("webpack");
const webpackconfig = require("react-scripts/config/webpack.config.js");
let config = webpackconfig("development");
const ReactRefreshWebpackPlugin = require("@pmmmwh/react-refresh-webpack-plugin");
config.plugins.push(new ReactRefreshWebpackPlugin());
const pkg = require("../package.json");

const webpackDevServer = require("webpack-dev-server");
webpackDevServer.contentBase = "./build";
webpackDevServer.hot = true;
webpackDevServer.host = "localhost";

const pathClient = "./node_modules/react-dev-utils/webpackHotDevClient.js";

fs.writeFileSync(
  pathClient,
  fs.readFileSync(pathClient).toString().replace(
    `var connection = new WebSocket(
    url.format({
      protocol: window.location.protocol === 'https:' ? 'wss' : 'ws',
      hostname: process.env.WDS_SOCKET_HOST || window.location.hostname,
      port: process.env.WDS_SOCKET_PORT || window.location.port,
      // Hardcoded in WebpackDevServer`,
    `var connection = new WebSocket(
  url.format({
    protocol: 'ws',
    hostname: 'localhost',
    port: 3000,
    // Hardcoded in WebpackDevServer`
  )
);
const overrides = require("../config-overrides");
overrides(config, process.env.NODE_ENV);

config.mode = "development";
config.devtool = "eval-cheap-module-source-map";
delete config.optimization;

config.output.publicPath = pkg.homepage;
config.output.path = paths.appBuild;
webpack(config).watch({}, (err, stats) => {
  if (err) {
    console.error(err);
  } else {
    copyPublicFolder();
  }
  console.error(
    stats.toString({
      chunks: false,
      colors: true,
    })
  );
});

function copyPublicFolder() {
  fs.copySync(paths.appPublic, paths.appBuild, {
    dereference: true,
    filter: (file) => file !== paths.appHtml,
  });
}
