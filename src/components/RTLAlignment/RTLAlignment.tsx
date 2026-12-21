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
import Button from "@torq-native/react-spectrum/Button";
import Textarea from "@torq-native/react-spectrum/Textarea";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./RTLAlignment.css";

export default class RTLAlignment extends Component<any, any> {
  constructor(props) {
    super(props);
    this.state = { direction: "rtl" };
  }
  handleClick = () => {
    if (this.state.direction === "rtl") {
      this.setState({ direction: "auto" });
    } else {
      this.setState({ direction: "rtl" });
    }
  };

  render() {
    return (
      <div>
        <h1>
          RTL Text within spans aligns differently on mac and windows :{" "}
          {<JiraLink jiraID="UXP-16698" />}
        </h1>
        <div style={{ width: "100%" }} dir={this.state.direction}>
          <h4>Current direction is: {this.state.direction}</h4>
          <span style={{ display: "block" }}>
            الجزيرة نت: آخر أخبار اليوم حول العالم
          </span>
          <span style={{ display: "block" }}>
            Text to be forced into RTL mode
          </span>
          <Textarea placeholder="enter text here"></Textarea>
          <Button onClick={this.handleClick}>
            <span>Toggle direction</span>
          </Button>
        </div>
      </div>
    );
  }
}
