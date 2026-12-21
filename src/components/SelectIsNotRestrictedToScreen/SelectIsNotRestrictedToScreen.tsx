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
import Select from "@torq-native/react-spectrum/Select";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./SelectIsNotRestrictedToScreen.css";

export default class SelectIsNotRestrictedToScreen extends Component {
  options = [
    {
      label: "Option 1",
      value: "option1",
    },
    {
      label: "Option 2",
      value: "option2",
    },
    {
      label: "Option 3",
      value: "option3",
    },
    {
      label: "Option 4",
      value: "option4",
    },
    {
      label: "Option 5",
      value: "option5",
    },
    {
      label: "Option 6",
      value: "option6",
    },
    {
      label: "Option 7",
      value: "option7",
    },
    {
      label: "Option 8",
      value: "option8",
    },
    {
      label: "Option 9",
      value: "option9",
    },
    {
      label: "Option 10",
      value: "option10",
    },
    {
      label: "Option 11",
      value: "option11",
    },
    {
      label: "Option 12",
      value: "option12",
    },
    {
      label: "Option 13",
      value: "option13",
    },
    {
      label: "Option 14",
      value: "option14",
    },
    {
      label: "Option 15",
      value: "option15",
    },
    {
      label: "Option 16",
      value: "option16",
    },
    {
      label: "Option 17",
      value: "option17",
    },
    {
      label: "Option 18",
      value: "option18",
    },
    {
      label: "Option 19",
      value: "option19",
    },
    {
      label: "Option 20",
      value: "option20",
    },
    {
      label: "Option 21",
      value: "option21",
    },
    {
      label: "Option 22",
      value: "option22",
    },
    {
      label: "Option 23",
      value: "option23",
    },
    {
      label: "Option 24",
      value: "option24",
    },
    {
      label: "Option 25",
      value: "option25",
    },
    {
      label: "Option 26",
      value: "option26",
    },
    {
      label: "Option 27",
      value: "option27",
    },
    {
      label: "Option 28",
      value: "option28",
    },
    {
      label: "Option 29",
      value: "option29",
    },
    {
      label: "Option 30",
      value: "option30",
    },
  ];

  render() {
    return (
      <div>
        <h1>
          Select is not restricted to Screen size :{" "}
          {<JiraLink jiraID="DVADR-4191199" />}
        </h1>
        A Select control / Dropdown takes too much vertical space and can be
        displayed off the screen for small screens or controls that are places
        near the bottom of the screen. The open flyout should adapt to available
        space or open to the top if needed.
        <br />
        Both controls have 30 items, the second Select control has a workaround
        to reduce the height via CSS
        <br />
        <br />
        <Select options={this.options} />
        <br />
        <Select options={this.options} menuClassName={"select-menuClassName"} />
      </div>
    );
  }
}
