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
import Button from "@torq-native/react-spectrum/Button";
import Slider from "@torq-native/react-spectrum/Slider";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";

export default class SliderWithLabel extends Component<any, any> {
  constructor(props) {
    super(props);
    this.state = { value: 5 };
  }

  render() {
    return (
      <div>
        <h1>
          The numerical label value is not updated, when the value is set from
          outside : {<JiraLink jiraID="UXP-16545" />}
        </h1>
        Move slider to have a value other than 3, then click the button
        <br />
        <Button onClick={() => this.setState({ value: 3 })}>
          <span>Set Slider to 3</span>
        </Button>
        <br />
        <Slider
          id="test-id"
          min={0}
          max={50}
          value={this.state.value}
          renderLabel
          label={"a label"}
          onChange={(val) => this.setState({ value: val })}
        />
      </div>
    );
  }
}
