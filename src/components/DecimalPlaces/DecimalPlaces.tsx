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
import NumberInput from "@torq-native/react-spectrum/NumberInput";
import { Component } from "react";

export class DecimalPlaces extends Component<any, any> {
  render() {
    return (
      <div>
        <h1>Number Input Fields with different step values</h1>
        <div>
          {"Step 1"}
          <NumberInput
            min={0}
            max={10}
            defaultValue={5}
            step={1}
            onChange={(value) =>
              console.debug("Value for <NumberInput> with step 1", value)
            }
          />
        </div>
        <div>
          {"Step 0.1"}
          <NumberInput
            min={0}
            max={1}
            defaultValue={0.5}
            step={0.1}
            onChange={(value) =>
              console.debug("Value for <NumberInput> with step 0.1", value)
            }
          />
        </div>
        <div>
          {"Step 0.01"}
          <NumberInput
            min={0}
            max={0.1}
            defaultValue={0.05}
            step={0.01}
            onChange={(value) =>
              console.debug("Value for <NumberInput> with step 0.01", value)
            }
          />
        </div>
      </div>
    );
  }
}

export default DecimalPlaces;
