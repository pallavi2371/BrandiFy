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
import Button from "@torq-native/react-spectrum/Button";
import Provider from "@torq-native/react-spectrum/Provider";
import { Component } from "react";
import { connect } from "react-redux";
import { StoreState } from "../../reducers";
import SimpleHello from "../SimpleHello/SimpleHello";

class DialogComponent extends Component<any, any> {
  dialogRef: any;

  handleClick = () => {
    this.setState({ showDialog: true });
    setTimeout(() => this.dialogRef?.show(), 500);
  };

  setRef = (ref) => {
    this.dialogRef = ref;
  };

  render() {
    return (
      <div>
        <h2>Test for components in dialogs:</h2>
        {this.state?.showDialog ? (
          <dialog ref={this.setRef}>
            <Provider theme={this.props.theme} scale="medium">
              <SimpleHello />
            </Provider>
          </dialog>
        ) : (
          ""
        )}
        <Button onClick={this.handleClick}>Open dialog</Button>
      </div>
    );
  }
}

const mapStateToProps = function (state: StoreState) {
  return {
    theme: state.themeState.theme,
  };
};

export default connect(mapStateToProps)(DialogComponent);
