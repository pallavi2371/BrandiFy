const readline = require("readline");
const { execSync } = require("child_process");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const adobeRepositories = [
  "//artifactory.corp.adobe.com/artifactory/api/npm/",
  "//artifactory.corp.adobe.com/artifactory/api/npm/npm-a4u-snapshot",
  "//artifactory.corp.adobe.com/artifactory/api/npm/npm-spectrum-release/",
  "//artifactory.corp.adobe.com:443/artifactory/api/npm/npm-react-release/",
  "//artifactory.corp.adobe.com/artifactory/api/npm/npm-torq-release/",
  "//artifactory.corp.adobe.com/artifactory/api/npm/npm-dva-extension-development-release/",
];

console.log("Installing npx globally to allow for use in pre commit hooks");
execSync("npm i -g npx --force");

rl.question("What is your adobe ldap (without @adobe.com)? ", (user) => {
  if (user === "") {
    console.error("Invalid user name");
    rl.close();
    return;
  }
  rl.question(
    "What is your artifactory API key? \n(first login to https://artifactory.corp.adobe.com/ and then navigate to https://artifactory.corp.adobe.com/ui/user_profile - will be stored base64 encoded in ~/.npmrc) ",
    (pass) => {
      if (pass === "") {
        console.error("Invalid password");
        rl.close();
        return;
      }
      let input = user + ":" + pass;
      input = input.replace("\n", "");
      let buff = Buffer.from(input);
      let base64data = buff.toString("base64");
      for (let repository of adobeRepositories) {
        execSync(
          'npm config set "' + repository + ':_auth" ' + base64data + "",
          (error, stdout, stderr) => {
            if (error) {
              console.log(`error: ${error.message}`);
              rl.close();
              return;
            }
            if (stderr) {
              console.log(`stderr: ${stderr}`);
              rl.close();
              return;
            }
            console.log(
              "api token updated for " + repository + "in .npmrc - done"
            );
          }
        );
      }
      execSync(
        'npm config set email "' +
          user +
          '@adobe.com" && npm config set registry "https://artifactory.corp.adobe.com/artifactory/api/npm/npmjs/"',
        (error, stdout, stderr) => {
          if (error) {
            console.log(`error: ${error.message}`);
            rl.close();
            return;
          }
          if (stderr) {
            console.log(`stderr: ${stderr}`);
            rl.close();
            return;
          }
          console.log(`done! updated your ~/.npmrc - happy coding!`);
        }
      );
      rl.close();
    }
  );
});

console.log("Installing npx globally to allow for use in pre commit hooks");
execSync("npm i -g npx --force");
