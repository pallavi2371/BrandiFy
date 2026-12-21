# dva-uxp-starter

A sample app using react-spectrum / torq-native and UXP to render a panel in DVA Apps

## Basic JS Dev Setup

### Mac

Download the node installer from `https://nodejs.org/en/download/` and choose the current stable version.
Install `yarn` via `npm install --global yarn` and also run `npm install npx -g -f`
The IDE of choice for react + js development is [VSCode](https://code.visualstudio.com/) (+ extensions for JS and React development)

### Windows

- Install node.js from https://nodejs.org/en/download/
- Install yarn from https://classic.yarnpkg.com/en/docs/install/#windows-stable

## Basic git setup

If you have never used corpt github before - make sure to setup an SSH key in order to be able to clone a repository using the below commands. https://help.github.com/en/github/authenticating-to-github/adding-a-new-ssh-key-to-your-github-account

## NPM RC Setup with Artifactory

in order to access the react spectrum components from actifactory you have to update your ~/.npmrc file from artifactory.
you can do so using the steps below or simply run 'yarn run artifactory'.

To do so:

- login to https://artifactory.corp.adobe.com/
- Then click on your ldap name on the top right corner
- copy the api token
- run `yarn run artifactory` in the uxp-starter-panel folder

## Quick start

When artifactory is configured you can run the following to clone and start the app:

`git clone git@git.corp.adobe.com:DVA/dva-js.git && cd dva-js/uxp-starter && yarn install && yarn run build`

Please note that for development you should first fork the repository to your private space and and clone it from there.

## UXP Extension Setup

To run your code inside of a panel, you need to first make it available. To do so first run `yarn run build`.

Now we need to create a scan folder for the UXP scanner to pick up: `mkdir uxpscanner`.
Next we need to symlink the build folder into the scan folder. On Mac you invoke the following terminal command: `cd uxpscanner && ln -s /Users/myuser/git/dva-uxp-starter/build/ uxp-starter`. On Windows you either create a shortcut of the build output folder in `uxpscanner` or create a symbolic link through `mklink`.
Next we will need to set the debug directory for the scanner in the debug-console - launch exoTest/ppro and hit ctrl-/ cmd-f12 or select from menu.
Set the value of `dvauxphost.DebugUXPDir` to the full path of your `uxpscanner` folder.
Restart.

After that point you can load your panel via `uxphost.load extension=dva.uxp.starter type=panel panelId=mainPanel` in e.g. premiere pros debug console.
To debug your application simply open chrome://inspect/#devices . This will open a chrome debugger against the running panel. Make sure you add the port you defined in your debug.json to the device list (localhost:9240) - else your panel will not be displayed in the list of available debug targets.

You can use `dvauxphost.UseDebugUXPDir` to enable/disable any extension to be found in the debug location. This allows you to verify the behavior between an installed version and your debug one. Please ensure that the version number of the extension in the debug location is the highest.

# VSCode install extensions

If you have VSCode `code` command registered on the terminal, you can use `cat .vscode/extensions| xargs -L 1 code --install-extension` in the panel directory to install all recommended extensions. (to install the `code` command in your terminal press shift+cmd+p -> 'install code on path' and reopen your terminal window.

# VSCode other settings

If you see warnings in standard JS files like `'import' is only available in ES6 (use 'esversion: 6'). (W119)jshint(W119)` and VSCode labels the JS files as `Babel Javascript`, then you can change the default mapping of JS files to be Typescript.
See https://stackoverflow.com/questions/49362018/typescript-on-js-file-with-vscode

# Frameworks used in this project

- React [Homepage](https://reactjs.org/)
- Redux (for state management and event propagation) [Homepage](https://redux.js.org/)
- Redux Observable (async state operations) [Homepage](https://redux-observable.js.org/)
- React-Spectrum (as UI framework) [Homepage](https://react-spectrum.corp.adobe.com/)
- Jest (as testing framework) [Homepage](https://jestjs.io/)

## Release process

For extensions hosted in dva/dva-js the release process to artifactory is fully automated. After every merged PR changes are deployed to a versioned package of that extension using the commit-id as postfix.

For extensions hosted outside of dva, the release should follow these steps:

- in your extension run: "export CI=true" (on mac or $env:CI=true on windows)
- yarn install
- yarn run build
- rm /build/debug.json

At this point the content of the "build" folder is ready to deployment to your application (or you can zip it and store it on artifactory). Applications should pick up every extension placed in their /UXP/plugins folder. Also make sure your plugin names are unique (folder name and name used in the /public/manifest.json)

## Available Scripts

In the project directory, you can run:

### `yarn run artifactory`

Asks for ldap and Artifactory API token and will generate/update your global .npmrc

### `yarn run syncbin`

Downloads any binaries from artifactory necessary for building/running. See [artifactory_binaries.json](artifactory_binaries.json) for the files that will be downloaded. This uses the `got` package to talk over http.

**Note**: This is also run in the `postinstall` step, so will be run automatically when `yarn install` is run.

### `yarn run start`

Runs the app in the development mode.<br>
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br>
You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.<br>
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn run build`

Builds the app for production to the `build` folder.<br>
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br>
Your app is ready to be deployed!

### `yarn run watch`

Re-build the app on every code change. This will update the /build folder on the fly (similar to yarn run start but without spawning a web server)

### `yarn run hot`

Re-build the app on every code change. This will update the /build folder on the fly (similar to yarn run start but without spawning a web server - emits code that is ready for use with hot reloading - e.g. starting both the hot and start scripts)

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### `yarn run build` fails to minify

This section has moved here: https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify

## History

Note that this repository was migrated into `dva-js` from another repo. The commit graph reflects this, but to follow a specific file's history through the migration, you must add some flags. For example:

```sh
git log -m --follow -- uxp-starter/scripts/artifactory.js
```

Without the `-m` and `--follow` flags, the only history show for the migrated file will be from the migration point onward.

This also means that many graphical Git UIs will not be able to easily follow the history of files before the migration unless you find the commit before the migration and check the file history from that point back.
