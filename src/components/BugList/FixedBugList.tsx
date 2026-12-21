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

import DecimalPlaces from "../DecimalPlaces/DecimalPlaces";
import ListStealsFocus from "../ListStealsFocus/ListStealsFocus";
import RTLAlignment from "../RTLAlignment/RTLAlignment";
import SectionWithRule from "../SectionWithRule/SectionWithRule";
import SliderWithLabel from "../SliderWithLabel/SliderWithLabel";
import SpanWrapping from "../SpanWrapping/SpanWrapping";
import TextSelection from "../TextSelection/TextSelection";
import ToolTipPointer from "../ToolTipPointer/ToolTipPointer";

let components = [
  SpanWrapping,
  DecimalPlaces,
  ListStealsFocus,
  RTLAlignment,
  SliderWithLabel,
  TextSelection,
  ToolTipPointer,
];

const FixedBugList = () => {
  return (
    <>
      Fixed issues:
      <br />
      {components.map((Component) => {
        return (
          <SectionWithRule>
            <Component />
          </SectionWithRule>
        );
      })}
    </>
  );
};

export default FixedBugList;
