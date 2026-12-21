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

import { Component, ObjectHTMLAttributes } from "react";

type CustomButtonViewProps = {
  customAttributes: any;
  onLongPress: (event: Event) => void;
} & ObjectHTMLAttributes<object>;

export default class CustomButtonView extends Component<
  CustomButtonViewProps,
  any
> {
  _viewRef: HTMLObjectElement;

  componentDidMount() {
    let { customAttributes, onLongPress, className } = this.props;
    if (customAttributes) {
      this._viewRef.setAttribute("customAttributes", customAttributes);
    }

    if (onLongPress) {
      this._viewRef.addEventListener("onLongPress", onLongPress);
    }

    if (className) {
      this._viewRef.setAttribute("class", className);
    }
  }

  render() {
    const props = this.props as ObjectHTMLAttributes<object>;
    return (
      <object
        is="custom-button-view"
        ref={(obj: HTMLObjectElement) => (this._viewRef = obj)}
        {...props}
      >
        {this.props.children || "custom-button-view"}
      </object>
    );
  }
}
