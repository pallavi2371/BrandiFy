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
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./SpanWrapping.css";

export default class SpanWrapping extends Component<any, any> {
  render() {
    return (
      <div>
        <h1>
          Text within spans wraps differently on mac and windows :{" "}
          {<JiraLink jiraID="DVAPR-4226314" />}
        </h1>

        <div style={{ width: "100%" }}>
          <span>a </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>very </span>
          <span>long </span>
          <span>text!</span>
        </div>

        <h1>If a span contains a line break the style does not continue</h1>
        <span className="highlightedText">
          This is the text before the line break <br /> this is the text after
          the line break
        </span>
      </div>
    );
  }
}
