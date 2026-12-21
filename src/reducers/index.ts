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

// Reducers - are used for changes to the application state
import { themeReducer, ThemeState } from "@dva/dva-components/theme";
import { versionReducer, VersionState } from "@dva/dva-components/version";
import { combineReducers } from "redux";
import testReducer, { TestState } from "./TestReducer";

export type StoreState = {
  testState: TestState;
  themeState: ThemeState;
  versionState: VersionState;
};

export const themeStateSelector = (state: StoreState) => state.themeState;
export const versionStateSelector = (state: StoreState) => state.versionState;

// Combine Reducers
const reducers = combineReducers({
  testState: testReducer,
  themeState: themeReducer,
  versionState: versionReducer,
});

export default reducers;
