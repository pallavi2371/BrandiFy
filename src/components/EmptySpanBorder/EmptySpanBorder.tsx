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
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./EmptySpanBorder.css";

export default class EmptySpanBorder extends Component {
  render() {
    return (
      <div>
        <h1>
          Empty spans with a border attribute are not rendered correctly:
          {<JiraLink jiraID="UXP-18936" />}
        </h1>
        <div>
          <span>Start:</span>
          <span className="spanWithBorder"></span>
          <span>:End</span>
        </div>
      </div>
    );
  }
}
