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

import * as types from "./ActionTypes";

export function increment(number: number) {
  return {
    type: types.INCREMENT,
    number,
  };
}

export function incrementSuccess(number: number) {
  return {
    type: types.INCREMENT_SUCCESS,
    number,
  };
}

export function cardSelectionChanged() {
  return {
    type: types.CARD_SELECTION_CHANGED,
  };
}
