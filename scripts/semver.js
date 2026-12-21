if (!process.env.CI) {
  let package = require("../package.json");
  let manifest = require("../public/manifest.json");

  let version = package.version;
  let versionRegEx = /^([\d]+)(?:\.([\d]*))?(?:\.([\d]*))?/;
  let [_, mayor, minor, micro] = versionRegEx.exec(version);
  let semVersion =
    mayor + "." + (minor ?? "0") + "." + (micro ? Number(micro) + 1 : 1);
  manifest.version = semVersion;

  let fs = require("fs");

  fs.writeFileSync("./build/manifest.json", JSON.stringify(manifest, null, 2));
  console.log("Auto version increment in manifest to: " + semVersion);
} else {
  console.log("CI detected - skipping auto version number generation");
}
