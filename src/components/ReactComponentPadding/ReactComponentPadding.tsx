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
import "./ReactComponentPadding.css";
import { ReactComponent as AudioMixIcon } from "./S_AudioMix_18_N_D_2x.svg";

export default class ReactComponentPadding extends Component<any, any> {
  render() {
    return (
      <div>
        <h1>
          Padding around ReactComponent rendering SVGs :{" "}
          {<JiraLink jiraID="UXP-16881" />}
        </h1>
        The following icons (SVG rendered via ReactComponent) should have
        padding
        <br />
        all 4 directions
        <AudioMixIcon className="react-component-padding" />
        padding-top
        <AudioMixIcon className="react-component-padding-top" />
        padding-right
        <AudioMixIcon className="react-component-padding-right" />
      </div>
    );
  }
}
