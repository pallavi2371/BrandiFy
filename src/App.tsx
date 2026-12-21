/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2019 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 **************************************************************************/

import { ThemeProvider } from "@dva/dva-components/theme";
import Provider from '@torq-native/react-spectrum/Provider';
import "@spectrum-css/vars/dist/spectrum-darkest.css";
import "@spectrum-css/vars/dist/spectrum-global.css";
import "core-js/stable";
import { Component } from "react";
import "regenerator-runtime/runtime";
import "./App.css";
import SimpleHello from "./components/SimpleHello/SimpleHello";
import Homepage from "./brandGuideline/HomePage";
import * as uxpViewTracker from "./domfacade/UxpViewTracker";
import { themeStateSelector, versionStateSelector } from "./reducers";

export default class App extends Component {
  onViewStarted() {
    console.debug(Date.now(), "App::onViewStarted");
  }

  onViewDestroying() {
    console.debug(Date.now(), "App::onViewDestroying");
  }

  componentDidMount() {
    uxpViewTracker.registerOnStartedCallback(this.onViewStarted);
    uxpViewTracker.registerOnDestroyingCallback(this.onViewDestroying);
  }

  render() {
    return (
      <Provider theme="darkest">
        <Homepage/>
      </Provider>
    );
  }
}