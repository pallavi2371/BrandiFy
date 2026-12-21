/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2021 Adobe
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
import Textarea from "@torq-native/react-spectrum/Textarea";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";

export default class TextSelection extends Component {
  render() {
    return (
      <div>
        <h1>
          Setting a selection range on text reverts back to selecting all:{" "}
          {<JiraLink jiraID="UXP-18489" />}
        </h1>
        <div style={{ width: "100%" }}>
          <Textarea
            value="This is a very long text ! Please select me!"
            autoFocus={true}
            onFocus={(e) => (e.target as any).setSelectionRange(10, 14)}
          />
        </div>
      </div>
    );
  }
}
