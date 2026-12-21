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
import { produce } from "immer";
import * as types from "../actions/ActionTypes";

export type TestState = {
  counter: number;
  cardSelected: boolean;
};

const initialState: TestState = {
  counter: 0,
  cardSelected: false,
};

const testReducer = produce((draft: TestState, action) => {
  switch (action.type) {
    case types.INCREMENT_SUCCESS:
      draft.counter = draft.counter + action.number;
      break;
    case types.INCREMENT_ERROR:
      draft.counter = 0;
      break;
    case types.CARD_SELECTION_CHANGED: {
      draft.cardSelected = !draft.cardSelected;
      break;
    }
    default:
  }
}, initialState);

export default testReducer;
