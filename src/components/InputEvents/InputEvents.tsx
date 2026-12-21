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
import Textarea from "@torq-native/react-spectrum/Textarea";
import React, { Component } from "react";

class InputEvents extends Component<any, any> {
  textAreaRef: React.RefObject<any>;

  constructor(props) {
    super(props);
    this.state = {
      copied: "",
      pastedAt: "",
      cut: "",
      monitor: "",
      keyEvent: "",
      inputBlur: "",
      documentBlur: "",
      documentBlurCounter: 0,
      windowBlur: "",
      windowBlurCounter: 0,
    };

    this.textAreaRef = React.createRef();
  }

  componentDidMount() {
    window.addEventListener("blur", this.handleWindowBlur);
    document.addEventListener("blur", this.handleDocumentBlur);
  }

  componentWillUnmount() {
    window.removeEventListener("blur", this.handleWindowBlur);
    document.removeEventListener("blur", this.handleDocumentBlur);
  }

  handleInputBlur = (e: React.FocusEvent) => {
    let value = "Input blur was received";
    this.setState({ inputBlur: value });
  };

  handleDocumentBlur = (e: FocusEvent): any => {
    let value = "Document blur was received";
    this.setState({
      documentBlur: value,
      documentBlurCounter: this.state.documentBlurCounter + 1,
    });
  };

  handleWindowBlur = (e: FocusEvent): any => {
    let value = "Window blur was received";
    this.setState({
      windowBlur: value,
      windowBlurCounter: this.state.windowBlurCounter + 1,
    });
  };

  handleCopy = (e) => {
    let start = e.target.selectionStart;
    let end = e.target.selectionEnd;
    let value =
      "From: " +
      start +
      " To: " +
      end +
      " Value: " +
      e.target.value.substring(start, end);
    this.setState({ copied: value });
  };

  handleKeyDown = (e: React.KeyboardEvent) => {
    let value =
      "Button: '" +
      e.key +
      "' + Alt: " +
      e.altKey +
      " Ctrl: " +
      e.ctrlKey +
      " Meta: " +
      e.metaKey;
    this.setState({ keyEvent: value });
  };

  handlePaste = (e) => {
    let start = e.target.selectionStart;
    let end = e.target.selectionEnd;
    let value = "From: " + start + " To: " + end;
    this.setState({ pastedAt: value });
  };

  handleCut = (e) => {
    let start = e.target.selectionStart;
    let end = e.target.selectionEnd;
    let value =
      "From: " +
      start +
      " To: " +
      end +
      " Value: " +
      e.target.value.substring(start, end);
    this.setState({ cut: value });
  };

  render() {
    setTimeout(() => {
      if (this?.textAreaRef?.current?._ref !== undefined) {
        this.textAreaRef.current._ref.focus();
      }
    }, 100);
    return (
      <div>
        <h1>Input events are only received after they are applied</h1>
        <Textarea
          placeholder="please paste and copy here"
          autofocus
          onKeyDown={this.handleKeyDown}
          onBlur={this.handleInputBlur}
          onCopy={this.handleCopy}
          onPaste={this.handlePaste}
          onCut={this.handleCut}
          ref={this.textAreaRef}
        />
        <div
          tabIndex={1}
          style={{ backgroundColor: "green" }}
          onKeyDown={this.handleKeyDown}
          onBlur={this.handleInputBlur}
          onCopy={this.handleCopy}
          onPaste={this.handlePaste}
          onCut={this.handleCut}
        >
          Click this div and try pressing some keys - some might trigger an
          event - some might get consumed by a native handler
        </div>
        <div>
          {" "}
          <span
            tabIndex={1}
            style={{ backgroundColor: "blue" }}
            onKeyDown={this.handleKeyDown}
            onBlur={this.handleInputBlur}
            onCopy={this.handleCopy}
            onPaste={this.handlePaste}
            onCut={this.handleCut}
          >
            Click this span and try pressing some keys - some might trigger an
            event - some might get consumed by a native handler
          </span>
        </div>
        <div>Copied text was: {this.state.copied?.toString()}</div>
        <div>Pasted text at position: {this.state.pastedAt?.toString()}</div>
        <div>Cut text was: {this.state.cut?.toString()}</div>
        <div>Key press event was: {this.state.keyEvent}</div>
        <div>Input Blur event was: {this.state.inputBlur}</div>
        <div>
          Document Blur event was: {this.state.documentBlur} ,times :{" "}
          {this.state.documentBlurCounter}
        </div>
        <div>
          Window Blur event was: {this.state.windowBlur} ,times :{" "}
          {this.state.windowBlurCounter}
        </div>
      </div>
    );
  }
}

export default InputEvents;
