/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2022 Adobe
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

import JiraLink from "../JiraLink/JiraLink";
import "./SpanAlignment.css";

const SpanAlignment = () => {
  return (
    <>
      <h1>
        Groups of spans with a background are rendered with a small gap on
        windows :{<JiraLink jiraID="UXP-19666" />}
      </h1>
      <br />
      <div>
        <span className="outerBackground">
          <span className="innerBackground">This </span>
          <span className="innerBackground">is </span>
          <span className="innerBackground">a </span>
          <span className="innerBackground">rendering </span>
          <span className="innerBackground">test </span>
          <span className="innerBackground">on </span>
          <span className="innerBackground">windows</span>
        </span>
      </div>
    </>
  );
};

export default SpanAlignment;
