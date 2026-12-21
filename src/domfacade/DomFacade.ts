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

import { ZStrings } from "@dva/dva-js-common";
import { TopLevelNamespace } from "@dva/types";

const requireUxp = (): TopLevelNamespace | undefined => {
  try {
    return require("uxp");
  } catch {
    return undefined;
  }
};

export function getClientInfo() {
  try {
    let dvaScripting = requireUxp()?.dvascripting;
    return dvaScripting?.ClientInfo;
  } catch (e) {
    console.log(e);
    console.log("uxp not found!");
    return undefined;
  }
}

export function localString(zstring: string) {
  return ZStrings.localize(zstring);
}

export function getCurrentVersion() {
  try {
    return getClientInfo()?.version + "#" + getClientInfo()?.build;
  } catch (e) {
    console.log("Falling back to default vaules - no UXP engine found");
    return "3.2.1";
  }
}
