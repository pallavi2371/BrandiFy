/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2019 Adobe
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
import Progress from "@torq-native/react-spectrum/Progress";
import { Component } from "react";
import { connect } from "react-redux";
import "./ProgressBar.css";

type ProgressBarState = {
  progress: number;
  timer: any;
};

type ProgressBarProps = {
  history: any;
};

export class ProgressBar extends Component<ProgressBarProps, ProgressBarState> {
  constructor(props) {
    super(props);
    this.state = {
      progress: 0,
      timer: null,
    };
  }

  handleCancel(e: any) {
    this.props.history?.goBack();
  }

  componentDidMount() {
    let timer = setInterval(() => {
      if (this.state.progress < 100) {
        this.setState({ progress: Math.min(100, this.state.progress + 10) });
      } else {
        this.props.history?.push("/");
      }
    }, 400);

    this.setState({ timer: timer });
  }

  componentWillUnmount() {
    clearInterval(this.state.timer);
  }

  handleNextClick(e) {
    this.props.history?.push("/");
  }

  render() {
    return (
      <div className="example-progress">
        <Progress
          label="Generating something ..."
          labelPosition="top"
          size="M"
          value={this.state.progress}
        />
        <div className="button-bar">
          <Button
            className="button-padding"
            label="Cancel"
            onClick={(e) => this.handleCancel(e)}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = function (store) {
  return {};
};

export default connect(mapStateToProps)(ProgressBar);
