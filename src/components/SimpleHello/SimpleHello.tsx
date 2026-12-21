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
import {
  Card,
  CardBody,
  CardCoverPhoto,
  CardFooter,
} from "@torq-native/react-spectrum/Card";
import Checkbox from "@torq-native/react-spectrum/Checkbox";
import Dialog from "@torq-native/react-spectrum/Dialog";
import Icon from "@torq-native/react-spectrum/Icon";
import Alert from "@torq-native/react-spectrum/Icon/Alert";
import ChevronDown from "@torq-native/react-spectrum/Icon/ChevronDown";
import ChevronUp from "@torq-native/react-spectrum/Icon/ChevronUp";
import Close from "@torq-native/react-spectrum/Icon/Close";
import Cloud from "@torq-native/react-spectrum/Icon/Cloud";
import Edit from "@torq-native/react-spectrum/Icon/Edit";
import IllustratedMessage from "@torq-native/react-spectrum/IllustratedMessage";
import Label from "@torq-native/react-spectrum/Label";
import ModalTrigger from "@torq-native/react-spectrum/ModalTrigger";
import OverlayTrigger from "@torq-native/react-spectrum/OverlayTrigger";
import Popover from "@torq-native/react-spectrum/Popover";
import Progress from "@torq-native/react-spectrum/Progress";
import Provider from "@torq-native/react-spectrum/Provider";
import Radio from "@torq-native/react-spectrum/Radio";
import RadioGroup from "@torq-native/react-spectrum/RadioGroup";
import Rule from "@torq-native/react-spectrum/Rule";
import Search from "@torq-native/react-spectrum/Search";
import Select from "@torq-native/react-spectrum/Select";
import Slider from "@torq-native/react-spectrum/Slider";
import Switch from "@torq-native/react-spectrum/Switch";
import { Tab, TabView } from "@torq-native/react-spectrum/TabView";
import Textarea from "@torq-native/react-spectrum/Textarea";
import Textfield from "@torq-native/react-spectrum/Textfield";
import Toast from "@torq-native/react-spectrum/Toast";
import Tooltip from "@torq-native/react-spectrum/Tooltip";
import Wait from "@torq-native/react-spectrum/Wait";
import Well from "@torq-native/react-spectrum/Well";
import { Component } from "react";
import ReactDOM from "react-dom";
import { connect } from "react-redux";
import * as testActions from "../../actions/TestActions";
import * as uxpHost from "../../domfacade/DomFacade";
import * as uxpViewTracker from "../../domfacade/UxpViewTracker";
import { StoreState } from "../../reducers";
import BugList from "../BugList/BugList";
import FixedBugList from "../BugList/FixedBugList";
import CreateSubtitlesDialog from "../CreateSubtitlesDialog/CreateSubtitlesDialog";
import CustomWidgets from "../CustomWidgets/CustomWidgets";
import InputEvents from "../InputEvents/InputEvents";
import LongTask from "../LongTask/LongTask";
import VirtualScroller from "../VirtualScroller/VirtualScroller";
import "./SimpleHello.css";

type SimpleHelloState = {
  progress: number;
  timer: any;
};

type SimpleHelloProps = {
  counter: number;
  cardSelected: boolean;
  dispatch: (action: any) => any;
};

export class SimpleHello extends Component<SimpleHelloProps, SimpleHelloState> {
  constructor(props) {
    super(props);
    this.state = {
      progress: 0,
      timer: null,
    };
  }
  handleNextClick(e) {
    let rootElement = document.createElement("dialog");
    rootElement.style.width = "480px";
    rootElement.style.height = "346px";
    document.appendChild(rootElement);
    (rootElement as any).showModal();
    ReactDOM.render(
      <Provider theme="darkest">
        <CreateSubtitlesDialog />
      </Provider>,
      rootElement
    );
  }

  handleCardSelectionChange = (e) => {
    this.props.dispatch(testActions.cardSelectionChanged());
  };

  renderSelectItem = (e) => {
    if (e.label === "-") return <Rule />;
    else return e.label;
  };

  render() {
    return (
      <div className="main">
        <TabView>
          <Tab label="Examples">
            <div>
              <h1>Hello UXP!</h1>
              <p>Application is at version: {uxpHost.getCurrentVersion()}</p>
              <Button
                className="buttomPadding"
                variant="cta"
                onClick={(e) => this.handleNextClick(e)}
              >
                <span>Spectrum Button</span>
              </Button>
              <Button disabled={true}>
                <span>disabled button</span>
              </Button>
            </div>
            <h2>A heading type 2</h2>
            <div>Some example Components:</div>
            <div>
              <Alert />
              <Icon>
                <ChevronUp />
              </Icon>
              <Icon>
                <ChevronDown />
              </Icon>
              <Icon>
                <Close />
              </Icon>
              <Icon>
                <Edit />
              </Icon>
              <div>
                <Card
                  selected={this.props.cardSelected}
                  onSelectionChange={this.handleCardSelectionChange}
                >
                  <CardCoverPhoto src="https://git.corp.adobe.com/pages/govett/photos/photos/DSC06369.jpg" />

                  <CardBody title="a Card example" subtitle="an image" />
                  <CardFooter>Footer</CardFooter>
                </Card>
              </div>
              <Slider
                min={1}
                max={100}
                defaultValue={50}
                renderLabel
                label="Slider label"
              />
              <div>
                This is a checkbox: <Checkbox />
              </div>
              <Label>Test Label</Label>
              <IllustratedMessage
                heading="No Results"
                description="Try another search"
                illustration={<Cloud />}
              />
              <Progress value={30} variant="positive" />
              <Textarea
                onChange={(e) => console.log("CHANGE")}
                onPaste={(e) => console.log("PASTE")}
                onCut={(e) => console.log("CUT")}
                onCopy={(e) => console.log("COPY")}
                onContextMenu={(e) => console.log("RIGHT CLICK")}
                placeholder="This is a textarea. Textareas can hold a lot of text that may span multiple lines. Make sure to account for this length and think of allowing it to also grow dynamically with the number of entered characters"
              />
              <Textfield
                placeholder="This is a textfield"
                onChange={(e) => console.log("CHANGE")}
                onPaste={(e) => console.log("PASTE")}
                onCut={(e) => console.log("CUT")}
                onCopy={(e) => console.log("COPY")}
              />
              <OverlayTrigger placement="bottom" trigger={["hover"]}>
                <div> Hover over me for a tooltip </div>
                <Tooltip
                  open
                  placement="right"
                  role="tooltip"
                  variant="inspect"
                >
                  <span>Hello i am a tooltip - i will trigger on hover </span>
                </Tooltip>
              </OverlayTrigger>
              <Search />
              <Select
                aria-label="Ice cream flavor"
                options={[
                  { label: "Chocolate", value: "chocolate" },
                  { label: "Vanilla", value: "vanilla" },
                  { label: "Strawberry", value: "strawberry" },
                  { label: "-", value: "", disabled: true },
                  { label: "Other Options . . .", value: "other" },
                ]}
                renderItem={this.renderSelectItem}
                required
              />
              <RadioGroup>
                <Radio label="Something" value="1" />
                <Radio label="Something else" checked value="2" />
              </RadioGroup>
              <Switch label="Example Switch"></Switch>
              <Well>
                <Wait />
              </Well>
              <div>
                <Toast variant="error">error</Toast>
                <Toast variant="warning">warning</Toast>
                <Toast
                  variant="info"
                  actionLabel="Click here"
                  onAction={(e) => console.log(e)}
                >
                  info
                </Toast>
                <Toast variant="success">success</Toast>
              </div>

              <ModalTrigger open={false}>
                <Button label="Click Me" variant="primary" modalTrigger />
                <Dialog
                  modalContent
                  title="The title"
                  confirmLabel="Do it"
                  size="S"
                  cancelLabel="close"
                >
                  the modal dialog content goes here
                </Dialog>
              </ModalTrigger>
              <OverlayTrigger trigger="click" placement="right">
                <Button label="Click" variant="primary" />
                <Popover title="Popover title" variant="default">
                  Popover content goes here...
                </Popover>
              </OverlayTrigger>
              <Button
                label="Close This View"
                variant="primary"
                onClick={(e) => uxpViewTracker.closeUXPInstance()}
              />
            </div>
          </Tab>
          <Tab label="Custom Native Components">
            <CustomWidgets />
          </Tab>
          <Tab label="Redux">
            <div>
              <h1>Redux state</h1>
              <Button
                className="buttomPadding"
                onClick={(e) => this.incrementAction(e)}
              >
                <span>Click to increment</span>
              </Button>
              <h2>Counter value: {this.props.counter}</h2>
            </div>
          </Tab>
          <Tab label="CSS">
            <div>
              <h2>CSS Examples</h2>
              <h3>Background colors:</h3>
              <h4>Solid color background</h4>
              <div className="solid-color-background"></div>
              <h4>Gradient color background</h4>
              <div className="gradient-background"></div>
              <h3>Flex layout</h3>
              <div className="flex">
                <div className="solid-color-background ">Block 1</div>
                <div className="solid-color-background ">Block 2</div>
                <div className="solid-color-background ">Block 3</div>
              </div>
            </div>
          </Tab>

          <Tab label="Bugs">
            <BugList />
          </Tab>

          <Tab label="Fixed Bugs">
            <FixedBugList />
          </Tab>

          <Tab label="Long Task">
            <LongTask progress={0} state="ready" />
          </Tab>
          <Tab label="Virtual Scroller">
            <h1>Virtual scroller of 800 Elements</h1>
            <VirtualScroller />
          </Tab>
          <Tab label="Input events">
            <InputEvents />
          </Tab>
        </TabView>
      </div>
    );
  }

  incrementAction(e: any) {
    this.props.dispatch(testActions.increment(1));
  }
}

// Redux - connects the global state to local props on changes
const mapStateToProps = function (state: StoreState) {
  return {
    counter: state.testState.counter,
    cardSelected: state.testState.cardSelected,
  };
};

export default connect(mapStateToProps)(SimpleHello);
