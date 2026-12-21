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

import DatepickerPopover from "../DatepickerPopover/DatepickerPopover";
import DialogComponent from "../DialogComponent/DialogComponent";
import DialogKeydownEvent from "../DialogKeydownEvent/DialogKeydownEvent";
import DragAndDrop from "../DragAndDrop/DragAndDrop";
import EmptySpanBorder from "../EmptySpanBorder/EmptySpanBorder";
import { EventPropagation } from "../EventPropagation/EventPropagation";
import FocusEvents from "../FocusEvents/FocusEvents";
import JapaneseTextWithUnderline from "../JapaneseTextWithUnderline/JapaneseTextWithUnderline";
import ReactComponentPadding from "../ReactComponentPadding/ReactComponentPadding";
import SectionWithRule from "../SectionWithRule/SectionWithRule";
import SelectIsNotRestrictedToScreen from "../SelectIsNotRestrictedToScreen/SelectIsNotRestrictedToScreen";
import SpanAlignment from "../SpanAlignment/SpanAlignment";
import TableViewer from "../TableViewScroller/TableView";
import ToolTipBackground from "../ToolTipBackground/ToolTipBackground";

const components = [
  EventPropagation,
  FocusEvents,
  SpanAlignment,
  TableViewer,
  DialogComponent,
  ReactComponentPadding,
  JapaneseTextWithUnderline,
  DatepickerPopover,
  SelectIsNotRestrictedToScreen,
  DialogKeydownEvent,
  EmptySpanBorder,
  DragAndDrop,
  ToolTipBackground,
];

const BugList = () => {
  return (
    <>
      Repro for known issues here:
      <br />
      {components.map((Component) => (
        <SectionWithRule>
          <Component />
        </SectionWithRule>
      ))}
    </>
  );
};

export default BugList;
