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
import { enableMapSet } from "immer";
import { applyMiddleware, legacy_createStore } from "redux";
import { createEpicMiddleware } from "redux-observable";
import { rootEpic } from "./epics/RootEpic";
import reducers from "./reducers";
// uncomment for debugging
//import logger from 'redux-logger'

enableMapSet();

const epicMiddleware = createEpicMiddleware();
// uncomment for debugging
// const middleWare = [epicMiddleware, logger];
const middleWare = [epicMiddleware];
const store = legacy_createStore(reducers, applyMiddleware(...middleWare));

epicMiddleware.run(rootEpic as any);

export default store;
