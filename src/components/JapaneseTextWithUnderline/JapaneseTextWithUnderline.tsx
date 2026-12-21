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
import Link from "@torq-native/react-spectrum/Link";
import { Component } from "react";
import JiraLink from "../JiraLink/JiraLink";
import "./JapaneseTextWithUnderline.css";

export default class JapaneseTextWithUnderline extends Component {
  render() {
    return (
      <div>
        <h1>
          Japanese characters inside of latin text show jump in underline :{" "}
          {<JiraLink jiraID="UXP-17587" />}
        </h1>
        <span className="css-class-textdecoration-underline">
          Japanese and other non-US characters êîô浬欺がな㐄 with CSS decoration
          underline
        </span>
        <br />
        <Link variant="quiet">
          Japanese and other non-US characters êîô浬欺がな㐄 inside a Link
          element with variant="quiet"
        </Link>
      </div>
    );
  }
}
