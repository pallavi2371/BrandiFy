/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2020 Adobe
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

// see dvauxpui/ui/scripting/src/UXPViewScriptObject.cpp for scriptObject
// implementation details

// declare the global uxpViewUID. This is livetime for the uxp instance window.
// this can be used to close the window from UXP
var uxpViewUID: string = "";

export const getUXPViewUID = () => {
  return uxpViewUID;
};

export const setUXPViewUID = (inViewUID: string) => {
  uxpViewUID = inViewUID;
  console.debug("VIEWUID:", inViewUID);
};

export const clearUXPViewUID = () => {
  console.debug("Clearing VIEWUID:", getUXPViewUID());
  uxpViewUID = "";
};

export const closeUXPInstance = () => {
  try {
    console.debug("CloseUXPInstance with VIEWUID:", getUXPViewUID());

    // returned value (Promise<bool>) is ignored
    require("uxp").dvauxpui.UXPView.closeWindow(getUXPViewUID());
  } catch (e) {
    // default window (browser) fallback
    window.close();
  }
};

// referenceNodeID can be defined in the manifest.
// this reference can be used to en-/dis-able a toolbar button
var referenceNodeID: Promise<string> = Promise.resolve("");

export const updateReferenceNodeID = () => {
  try {
    // ToDo sskwirbl: DVAPR-4223920, read this reference node direct from the mainfest.
    referenceNodeID = require("uxp").dvauxpui.UXPView.getReferenceNodeID(
      getUXPViewUID()
    );
    console.debug("GetReferenceNodeID:", referenceNodeID);
  } catch (e) {
    console.debug("UXP GetReferenceNodeID not available");
    referenceNodeID = Promise.resolve("");
  }
};

export const enableUXPReferenceNode = (inEnable: boolean) => {
  referenceNodeID
    .then((nodeID) => {
      try {
        if (nodeID) {
          console.debug("UXP Enable Node:", nodeID, " with Enable:", inEnable);
          require("uxp").dvauxpui.UXPView.enableReferenceNode(nodeID, inEnable);
        } else {
          console.debug(
            "Can not call UXPView.enableReferenceNode without valid reference."
          );
        }
      } catch (e) {
        console.debug("UXP enableUXPReferenceNode not available");
      }
    })
    .catch((error) => {
      console.debug(
        "Promise for referenceNodeID did not resolve due to:",
        error
      );
    });
};

export interface UxpViewTrackerCallBackFunction {
  (): void;
}

export const registerOnStartedCallback = (
  eventCallback: UxpViewTrackerCallBackFunction
): boolean => {
  console.debug(Date.now(), "registerOnStartedCallback");
  try {
    let UXPViewEvent = require("uxp").dvauxpui.UXPViewEvent;
    let UXPEventRoot = require("uxp").dvascripting.eventRoot;

    UXPEventRoot.addEventListener(UXPViewEvent.UXPVIEW_STARTED, (e) => {
      // view ID will be send by host app
      console.debug(Date.now(), "UXPVIEW_STARTED");
      setUXPViewUID(e.viewUID);

      setTimeout(() => {
        // get the reference Node during startup, but the Promise does not resolve,
        // when we call it right now. use setTimeout() to work around this issue
        // it can be used on destruction, when the uxpViewId is already cleared
        updateReferenceNodeID();

        // notify the callback, after we have the refNodeId
        eventCallback();
      }, 0);
    });
  } catch (e) {
    console.debug("registerOnStartedCallback failed", e);
    return false;
  }

  return true;
};

export const registerOnDestroyingCallback = (
  eventCallback: UxpViewTrackerCallBackFunction
) => {
  console.debug(Date.now(), "registerOnDestroyingCallback");
  try {
    let UXPViewEvent = require("uxp").dvauxpui.UXPViewEvent;
    let UXPEventRoot = require("uxp").dvascripting.eventRoot;

    UXPEventRoot.addEventListener(UXPViewEvent.UXPVIEW_DESTROYING, (e) => {
      // view ID will be sent and destroyed
      console.debug(Date.now(), "UXPVIEW_DESTROYING VIEWUID:", e.viewUID);

      // notify the callback
      eventCallback();

      // cleanup
      clearUXPViewUID();
    });
  } catch (e) {
    console.debug("registerOnDestroyingCallback failed", e);
  }
};
