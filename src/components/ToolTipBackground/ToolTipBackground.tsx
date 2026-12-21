/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2024 Adobe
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
import { ReactComponent as Marker } from "../../icons/DurationMarker.svg";
import { ReactComponent as SelectedMarker } from "../../icons/SingleMarker.svg";
import JiraLink from "../JiraLink/JiraLink";

class ToolTipBackground extends Component<any, any> {
  constructor(props) {
    super(props);
    this.state = {
      selected: false,
    };
  }

  handleClick = (e) => {
    let selected = this.state.selected;
    this.setState({ selected: !selected });
  };

  render() {
    let comments = "Testing 123 Testing 123";
    let markerStyle = {
      stroke: "var(--spectrum-global-color-gray-700)",
      fill: "var(--spectrum-global-color-gray-700)",
      width: "20px",
    };
    let toolTipStyle = {
      color: "blue",
    };
    return (
      <div>
        <h1>
          Tooltip backgrounds disappear after svg changes due to selection
          state:
          {<JiraLink jiraID="UXP-22398" />}
        </h1>
        <OverlayTrigger placement="right" trigger="hover" delayShow={500}>
          {this.state.selected ? (
            <SelectedMarker style={markerStyle} onClick={this.handleClick} />
          ) : (
            <Marker style={markerStyle} onClick={this.handleClick} />
          )}
          {comments ? (
            <Tooltip
              open
              placement="right"
              role="tooltip"
              variant="inspect"
              style={toolTipStyle}
            >
              {comments}
            </Tooltip>
          ) : (
            <></>
          )}
        </OverlayTrigger>
      </div>
    );
  }
}

export default ToolTipBackground;
