process.env.NODE_ENV = "development";

const fs = require("fs-extra");
const paths = require("react-scripts/config/paths");
const webpack = require("webpack");
const webpackconfig = require("react-scripts/config/webpack.config.js");
const config = webpackconfig("development");
const pkg = require("../package.json");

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
