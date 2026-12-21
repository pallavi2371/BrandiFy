/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2022 Adobe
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

import { useCallback, useEffect, useRef, useState } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./FocusEvents.css";

const FocusEvents = () => {
  let [focusEvent, setFocusEvent] = useState("");

  let ref: any = useRef();
  let focus = useCallback(() => {
    setFocusEvent("focus");
  }, [setFocusEvent]);
  let blur = useCallback(() => {
    setFocusEvent("blur");
  }, [setFocusEvent]);
  let focusIn = useCallback(() => {
    setFocusEvent("focusin");
  }, [setFocusEvent]);
  let focusOut = useCallback(() => {
    setFocusEvent("focusout");
  }, [setFocusEvent]);

  useEffect(() => {
    ref?.current?.addEventListener("focusin", focusIn);
    ref?.current?.addEventListener("focusout", focusOut);
  }, [focusIn, focusOut]);

  return (
    <>
      <h1>
        <span>Focus events are not fully supported</span>
        <JiraLink jiraID="UXP-19880" />
      </h1>
      <br />
      <div>Last focus event received: {focusEvent ?? "none"}</div>
      <div className="focusBox" tabIndex={1} ref={ref}>
        Type: focusin / focusout - click me to trigger focusin / click outside
        to trigger focusout
        <input></input>
      </div>
      <div className="focusBox" tabIndex={1} onFocus={focus} onBlur={blur}>
        Type: focus / blur - click me to trigger focus / click outside to
        trigger blur
        <input></input>
      </div>
    </>
  );
};

export default FocusEvents;
