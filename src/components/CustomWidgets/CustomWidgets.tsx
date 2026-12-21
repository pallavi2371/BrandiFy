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

import { NativeWidget } from "@dva/dva-js-ui";
import { Component } from "react";
import CustomButtonView from "./CustomButtonView";
import CustomTextView from "./CustomTextView";
import "./CustomWidgets.css";

export default class CustomWidgets extends Component<any, any> {
  _textRef: HTMLObjectElement;

  onClicked = () => {
    console.log("Normal Button clicked");
  };

  onLongPressed = () => {
    console.log("Custom button Long pressed.");
  };

  onChanged = (e) => {
    console.debug(
      "changed event:",
      e.type,
      " With Data:",
      e.detail.data,
      " From ControlType:",
      e.detail.controlType,
      " And ControlID:",
      e.detail.controlID
    );
  };

  componentDidMount() {
    if (this._textRef) {
      const attr: string = JSON.stringify({
        message: "Hello from first custom text view",
      });
      this._textRef.setAttribute("customAttributes", attr);
    }
  }

  onMouseEnter = () => {
    console.log("mouse entered");
  };

  render() {
    let newAttr: string = JSON.stringify({ playerState: "stop" });
    return (
      <div className="custom-widgets-cont">
        <h2>Custom Widgets</h2>
        <div className="ui-block">
          <h3>Normal Text</h3>
        </div>
        {/* 1. direct use the object tag in render() and set attributes in componentDidMount() */}
        <div className="ui-block">
          <object
            is="custom-text-view"
            ref={(obj: HTMLObjectElement) => (this._textRef = obj)}
          >
            dva uxp custom text view
          </object>
        </div>
        {/* 2. use a wrapper React compoent, e.g. CustomTextView  */}
        <div className="ui-block">
          <CustomTextView
            customAttributes={JSON.stringify({
              message: "Hello from the other custom text",
            })}
            onMouseEnter={this.onMouseEnter}
          />
        </div>
        <div className="ui-block">
          <button
            onClick={this.onClicked}
            className="ui-btn"
            style={{ width: "150px" }}
          >
            Normal Button
          </button>
        </div>
        <div className="ui-block">
          <CustomButtonView
            customAttributes={JSON.stringify({ message: "Long press" })}
            onLongPress={this.onLongPressed}
            className="ui-btn"
            style={{ width: "200px" }}
          />
        </div>
        <div className="ui-block">
          <div>
            Example for hosting a custom widget based on a drover
            UI_ControlView. ControlType specifies which registered
            UI_ControlView will be hosted. If this plugin isn't available a
            default text error will be displayed. To host a custom view you need
            to copy the CustomControlsView.tsx first into your module before
            accessing. More information can be found at:
            <br />
            https://wiki.corp.adobe.com/display/drover/Custom+controls+in+details#Customcontrolsindetails-SpecialDVAcase:HowtohostaUI_ControlViewbasedDroverClassascustomwidget
          </div>
          <NativeWidget
            customAttributes={JSON.stringify({
              data: newAttr,
              controlType: "dvauxpui.dummyCustomControlView",
              controlID: "MainPlayer",
            })}
            onChanged={this.onChanged}
            className="ui-player"
            onMouseEnter={this.onMouseEnter}
          />
        </div>
      </div>
    );
  }
}
