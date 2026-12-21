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
import Button from "@torq-native/react-spectrum/Button";
import Heading from "@torq-native/react-spectrum/Heading";
import Radio from "@torq-native/react-spectrum/Radio";
import RadioGroup from "@torq-native/react-spectrum/RadioGroup";
import Rule from "@torq-native/react-spectrum/Rule";
import Select from "@torq-native/react-spectrum/Select";
import { Component } from "react";
import "./CreateSubtitlesDialog.css";

export class CreateSubtitlesDialog extends Component {
  render() {
    return (
      <div className="subtitlesDialog">
        <Heading>Format</Heading>
        <Rule />
        <Select />
        <RadioGroup name="captionSource">
          <Radio label="Create from sequence transcript" value="1" />
          <Radio label="Create blank track" value="2" />
        </RadioGroup>
        <div className="buttonGroup">
          <Button onClick={(e) => this.close()}>
            <span>Cancel</span>
          </Button>
          <Button variant="cta" onClick={(e) => this.close()}>
            <span>Ok</span>
          </Button>
        </div>
      </div>
    );
  }
  close() {
    (document.getElementsByTagName("dialog")[0] as any).close();
  }
}

export default CreateSubtitlesDialog;
