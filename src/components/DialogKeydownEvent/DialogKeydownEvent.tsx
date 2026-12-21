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
import Provider from "@torq-native/react-spectrum/Provider";
import { Component } from "react";
import "./DialogKeydownEvent.css";

// Component to reproduce DVASE-2546: [New Captions] Allow confirmation of a new preset name with enter key
class DialogKeydownEvent extends Component<any, any> {
  dialogRef: any;

  handleClick = () => {
    this.setState({ showDialog: true });
    setTimeout(() => this.dialogRef?.show(), 500);
  };

  setRef = (ref) => {
    this.dialogRef = ref;
    if (this.dialogRef) {
      this.dialogRef.addEventListener("cancel", this.handleCancel, false);
      this.dialogRef.addEventListener("keydown", this.handleKeydown, false);
    }
  };

  handleKeydown = (e) => {
    console.log("Keydown event triggered. Key pressed: " + e); // this never happens
  };

  handleCancel = () => {
    (document.getElementsByTagName("dialog")[0] as any).close();
  };

  handleConfirm = () => {
    // Enter does not get here
    console.log("Dialog confirm");
    (document.getElementsByTagName("dialog")[0] as any).close();
  };

  render() {
    return (
      <div>
        <h2>Test add "keydown" event listener to dialog (DVASE-2546)</h2>
        {this.state?.showDialog ? (
          <Provider theme={this.props.theme} scale="medium">
            <dialog ref={this.setRef} className="testDialog">
              <Heading>Test</Heading>
              <div className="buttonGroup">
                <div className="buttonRight">
                  <Button variant="cta" onClick={this.handleConfirm}>
                    <span>Create</span>
                  </Button>
                </div>
                <Button onClick={this.handleCancel}>
                  <span>Cancel</span>
                </Button>
              </div>
            </dialog>
          </Provider>
        ) : (
          ""
        )}
        <Button onClick={this.handleClick}>Open dialog</Button>
      </div>
    );
  }
}

export default DialogKeydownEvent;
