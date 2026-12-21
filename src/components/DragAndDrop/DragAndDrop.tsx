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
import { useCallback, useState } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./DragAndDrop.css";

export default function DragAndDrop() {
  let [dropResult, setDropResult] = useState("<drop zone>");
  let handleDrop = useCallback(
    (e) => {
      setDropResult(e);
    },
    [setDropResult]
  );
  let handleDragEnter = useCallback(() => {
    setDropResult("about to be dropped" as any);
  }, [setDropResult]);
  let handleDragLeave = useCallback(() => {
    setDropResult("<drop zone>" as any);
  }, [setDropResult]);
  let handleDragStart = useCallback(
    (e) => {
      setDropResult("drag was started ..." as any);
    },
    [setDropResult]
  );

  return (
    <div>
      <h1>
        Draggable elements render the background over the foreground:
        {<JiraLink jiraID="UXP-20017" />}
      </h1>
      <div className="dragElements">
        <span>Draggable element here:</span>
        <span
          draggable={true}
          onDragStart={handleDragStart}
          className="draggeableWithBackground"
        >
          I am draggable!
        </span>
        <span>Drop zone here:</span>
        <span
          className="dropZone"
          onDrop={handleDrop}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
        >
          {dropResult}
        </span>
      </div>
    </div>
  );
}
