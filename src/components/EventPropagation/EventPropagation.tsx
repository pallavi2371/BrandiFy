/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2023 Adobe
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
import Button from "@torq-native/react-spectrum/Button";
import Textfield from "@torq-native/react-spectrum/Textfield";
import { useCallback, useRef } from "react";
import JiraLink from "../JiraLink/JiraLink";

export const EventPropagation = () => {
  const ref = useRef<HTMLDialogElement>(null);
  const show = useCallback(() => {
    ref.current?.showModal();
  }, [ref]);
  const parentListener = useCallback((e: any) => {
    console.log("parentListener", e);
  }, []);
  const textFieldListener = useCallback((e: any) => {
    e.stopPropagation();
    e.preventDefault();
    console.log("textFieldListener", e);
  }, []);

  return (
    <div>
      <h1>
        Events emitted on the dialog parent even when stopped for "Enter" key:
        {<JiraLink jiraID="UXP-21881" />}
      </h1>
      <Button onClick={show} />
      <dialog
        className="theParent"
        onKeyUp={parentListener}
        ref={ref}
        style={{ width: "500px", height: "500px" }}
      >
        <Textfield className="theChild" onKeyUp={textFieldListener}>
          Show dialog with event bugs
        </Textfield>
      </dialog>
    </div>
  );
};
