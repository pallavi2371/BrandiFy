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

import { themeEpics } from "@dva/dva-components/theme";
import { sliceEpicsToState } from "@dva/dva-components/utils";
import { versionEpics } from "@dva/dva-components/version";
import { combineEpics } from "redux-observable";
import { catchError } from "rxjs/operators";
import { themeStateSelector, versionStateSelector } from "../reducers";
import * as testEpics from "./TestEpics";

export const rootEpic = (action$, store$, dependencies) =>
  combineEpics(
    ...Object.values(testEpics),
    ...sliceEpicsToState(Object.values(themeEpics), themeStateSelector),
    ...sliceEpicsToState(Object.values(versionEpics), versionStateSelector)
  )(action$, store$, dependencies).pipe(
    catchError((error, source) => {
      console.error(error);
      return source;
    }) as any
  );
