const got = require("got");
const fs = require("fs");
const stream = require("stream");
const { promisify } = require("util");
const process = require("process");

const username = process.env.ARTIFACTORY_USER;
const password = process.env.ARTIFACTORY_API_KEY;

const artifactory_url_prefix = "https://artifactory.corp.adobe.com/artifactory";

const pipeline = promisify(stream.pipeline);

const download = (repo, pkg_name, binary_path, local_path) => {
  return (async () => {
    const url =
      artifactory_url_prefix +
      "/" +
      repo +
      "/dva-js/" +
      pkg_name +
      "/" +
      binary_path;
    try {
      const options = {
        password: password,
      };
      if (username) {
        options["username"] = username;
      }
      await pipeline(
        got.stream(url, options),
        fs.createWriteStream(local_path)
      );
      console.log("Downloaded", binary_path, "to", local_path);
      return true;
    } catch (error) {
      console.log("Error retrieving", url, "\n", error);
      //console.log('error:', error.request);
      return false;
    }
  })();
};

console.log("Starting binary sync");

let binaries = fs.readFileSync(process.argv[2]);
let binary_list = JSON.parse(binaries);
let downloads = [];

binary_list["downloads"].forEach((dl) => {
  dl["files"].forEach((f) => {
    downloads.push(
      download(dl["repo"], dl["pkg_name"], f["remote_path"], f["local_path"])
    );
  });
});

Promise.all(downloads).then((results) => {
  let download_errors = false;
  results.forEach((r) => {
    if (!r) {
      download_errors = true;
    }
  });

  if (download_errors) {
    console.log("******************************");
    console.log("*** Binary sync had errors ***");
    console.log("******************************");
    process.exit(1);
  } else {
    console.log("Binary sync complete");
  }
});
