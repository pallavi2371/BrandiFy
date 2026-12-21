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
import Datepicker from "@torq-native/react-spectrum/Datepicker";
import { Component, Fragment } from "react";
import JiraLink from "../JiraLink/JiraLink";

export class DatepickerPopover extends Component<any, any> {
  render() {
    return (
      <Fragment>
        <h1>
          YouTube Schedule feature blocked by non-working Datepicker :{" "}
          {<JiraLink jiraID="DVAPR-4230372" />}
        </h1>
        Clicking on the calendar/clock button will open non-working popover
        where you should be able to set date/time
        <br />
        <div>
          <Datepicker type="date" value="today" aria-label="Date" />
          <Datepicker type="time" value="today" aria-label="Time" />
        </div>
      </Fragment>
    );
  }
}

export default DatepickerPopover;
