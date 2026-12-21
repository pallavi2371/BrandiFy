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
import OverlayTrigger from "@torq-native/react-spectrum/OverlayTrigger";
import Tooltip from "@torq-native/react-spectrum/Tooltip";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";

export default class ToolTipPointer extends Component<any, any> {
  renderTextWithToolTip(text, toolTip) {
    let delayShow = 300;
    return (
      <OverlayTrigger placement="top" trigger={["hover"]} delayShow={delayShow}>
        <span>{text}</span>
        <Tooltip open placement="top" role="tooltip" variant="inspect">
          {toolTip}
        </Tooltip>
      </OverlayTrigger>
    );
  }

  render() {
    return (
      <div>
        <h1>
          Tooltip pointer are not centered over the trigger text :{" "}
          {<JiraLink jiraID="UXP-15754" />}
        </h1>
        <div style={{ width: "100%" }}>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
          {this.renderTextWithToolTip(
            "yes",
            "a long tool tip to show the problem"
          )}
          <span> no </span>
        </div>
        Hoover over the "yes" words to trigger a tooltip, observe the small
        pointing arrow. The first tooltip is moved to the right. The last
        tooltip may be moved to the left, if the text is close to the right
        window border.
      </div>
    );
  }
}
