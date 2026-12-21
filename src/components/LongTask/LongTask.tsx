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
import { Component } from "react";

type UnloadEvent = {
  NeedMoreTime: (any) => void;
  FinishedWork: () => void;
};

const registerTaskForUnloading = (task: Task) => {
  try {
    let dvascripting = require("uxp").dvascripting;
    dvascripting.eventRoot.addEventListener(
      require("uxp").dvauxpui.UXPUnloadEvent.UXPUNLOAD_INITIATED,
      (event: UnloadEvent) => {
        // ask for more time only if there is active task going on
        if (task.isBusy()) {
          // here 0 means: "I can't provide estimate of the progress yet". We are trying to respond immediately to the
          // event since there is timeout detection on the host. Next calls to NeedMoreTime will have more accurate
          // progress values
          task.interrupt();
          event.NeedMoreTime(task.getNormalizedProgress());
          task.completionCallback = () => event.FinishedWork();
          task.progressCallback = () => {
            event.NeedMoreTime(task.getNormalizedProgress());
          };
        }
      }
    );
  } catch (e) {
    console.log(e);
  }
};

class Task {
  taskProgress: number;
  taskState: string;
  stepDuration: number;
  stepFuncHandle: number;
  interrupted: boolean;
  completionCallback: () => void;
  progressCallback: () => void;

  constructor(completionCallback: () => void, progressCallback: () => void) {
    this.taskProgress = 0;
    this.taskState = "ready";
    this.stepDuration = 15000 / 100; // Time (15s) / update steps(100)
    this.stepFuncHandle = 0;
    this.interrupted = false;
    this.completionCallback = completionCallback;
    this.progressCallback = progressCallback;
  }

  reset() {
    this.taskProgress = 0;
    this.taskState = "ready";
    if (this.stepFuncHandle !== 0) {
      window.clearTimeout(this.stepFuncHandle);
    }
    this.stepFuncHandle = 0;
  }

  getNormalizedProgress() {
    return this.taskProgress / 100.0;
  }

  setBusy(comp) {
    this.taskProgress = 0;
    this.taskState = "busy";
  }

  isBusy() {
    return this.taskState === "busy";
  }

  interrupt() {
    this.interrupted = true;
  }

  doWork() {
    this.taskProgress += 1.0;
    this.progressCallback();
  }

  done() {
    this.reset();
    this.completionCallback();
  }

  oneStep(comp) {
    this.doWork();

    if (this.taskProgress < 100) {
      this.stepFuncHandle = window.setTimeout(
        () => this.oneStep(comp),
        this.stepDuration
      );
    } else {
      this.done();
    }

    comp.setStateAndProgress(this.taskState, this.taskProgress);
  }

  simulateLongTask(comp) {
    if (!this.isBusy()) {
      this.setBusy(comp);
      setTimeout(() => this.oneStep(comp), this.stepDuration);
    }
  }
}

type LongTaskState = {
  progress: number;
  state: string;
};

export class LongTask extends Component<any, LongTaskState> {
  task: Task;

  constructor(props) {
    super(props);
    this.task = new Task(
      () => {},
      () => {}
    );
    this.state = {
      progress: 0,
      state: "ready",
    };
    registerTaskForUnloading(this.task);
  }

  handleButtonClick(e: any) {
    this.task.simulateLongTask(this);
  }

  setStateAndProgress(state, progress) {
    this.setState({ state: state, progress: progress });
  }

  render() {
    return (
      <div>
        <h1>
          Simulate long task which will take 15 seconds to complete and it will
          save file at the end
        </h1>

        <Button
          className="buttomPadding"
          onClick={(e) => this.handleButtonClick(e)}
        >
          <span>Click to start the task</span>
        </Button>

        <h2>
          Task state: {this.state.state}, progress: {this.state.progress}%
        </h2>
      </div>
    );
  }
}

export default LongTask;
